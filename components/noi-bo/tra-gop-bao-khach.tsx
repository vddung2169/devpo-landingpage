"use client";

import { useMemo, useState } from "react";
import {
  AlertTriangle,
  Check,
  Copy,
  Info,
  Smartphone,
  Wallet,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { formatVND } from "@/lib/utils";
import {
  bankCreditCardOptions,
  calcHdSaisonMirae,
  calcHomeCredit,
  calcICloud,
  formatRate,
  HD_MIRAE_MIN_DOWN_PAYMENT,
  hdSaisonMiraeTerms,
  HOME_CREDIT_MIN_DOWN_PAYMENT,
  HOME_CREDIT_RATES,
  homeCreditRateFor,
  homeCreditTerms,
  ICLOUD_MIN_DOWN_PAYMENT,
  icloudTerms,
  PAYMENT_METHODS,
  TRA_GOP_DISCLAIMER,
  type BankCreditCardOption,
  type TraGopMethod,
  type TraGopResult,
} from "@/lib/tra-gop-data";

/* -------------------------------------------------------------------------- */
/* Danh sách hình thức lấy từ PAYMENT_METHODS, dùng chung với trang công cụ     */
/* /cong-cu-mua-iphone/tra-gop. Ở đây chỉ khai báo phần tính toán cho nhân viên */
/* -------------------------------------------------------------------------- */

interface CalcConfig {
  minDown: number;
  /** Danh sách kỳ hạn hiển thị + hàm tính cho từng kỳ hạn. */
  terms: number[];
  calc: (loan: number, months: number, rate: number) => TraGopResult;
  /** Nhãn phụ mô tả cách tính lãi. */
  note: string;
  /** Điều kiện riêng cho nội bộ, thay cho câu công khai trên trang công cụ. */
  points?: string[];
}

/** Hình thức không có ở đây (thẻ, SPayLater) thì không tính góp/tháng. */
const CALCS: Partial<Record<TraGopMethod, CalcConfig>> = {
  "hd-mirae": {
    minDown: HD_MIRAE_MIN_DOWN_PAYMENT,
    terms: hdSaisonMiraeTerms.map((t) => t.months),
    calc: calcHdSaisonMirae,
    note: "Góp/tháng theo bảng lãi đối tác (dư nợ giảm dần).",
  },
  "home-credit": {
    minDown: HOME_CREDIT_MIN_DOWN_PAYMENT,
    terms: homeCreditTerms,
    calc: calcHomeCredit,
    note: "Lãi/tháng trên số tiền vay × số tháng.",
  },
  icloud: {
    minDown: ICLOUD_MIN_DOWN_PAYMENT,
    terms: icloudTerms,
    calc: calcICloud,
    note: "Lãi 8%/tháng trên nợ gốc × số tháng.",
    points: [
      `Trả trước từ ${ICLOUD_MIN_DOWN_PAYMENT * 100}% giá máy, kỳ hạn ${icloudTerms[0]}–${icloudTerms[icloudTerms.length - 1]} tháng.`,
    ],
  },
};

const MAX_PRICE = 100_000_000;

const clampMoney = (value: number, max = MAX_PRICE) =>
  Math.min(max, Math.max(0, Math.round(value || 0)));

/** Parse chuỗi có dấu phân cách nhóm ("25.000.000") -> số nguyên. */
const parseDigits = (raw: string) => Number(raw.replace(/\D/g, "")) || 0;

export function TraGopBaoKhach() {
  const [price, setPrice] = useState(25_000_000);
  const [down, setDown] = useState(5_000_000);
  const [method, setMethod] = useState("hd-mirae");
  const [pickedRate, setPickedRate] = useState(HOME_CREDIT_RATES[0]);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const info = PAYMENT_METHODS.find((m) => m.id === method) ?? PAYMENT_METHODS[0];
  const config = CALCS[info.tab];
  const minDown = config?.minDown ?? 0;
  const isHomeCredit = info.tab === "home-credit";
  // Có ngưỡng giá thì lấy lãi theo giá máy, chưa có thì nhân viên tự chọn
  const tierRate = homeCreditRateFor(price);
  const rate = tierRate ?? pickedRate;
  const loan = Math.max(0, price - down);
  const minDownAmount = Math.round(price * minDown);
  const downRatio = price > 0 ? down / price : 0;
  const belowMinDown = price > 0 && down < minDownAmount;

  // Tính sẵn kết quả cho từng kỳ hạn của hình thức đang chọn
  const rows = useMemo(
    () =>
      (config?.terms ?? []).map((months) => ({
        months,
        ...config!.calc(loan, months, rate),
      })),
    [config, loan, rate],
  );

  const copy = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      window.setTimeout(
        () => setCopiedKey((k) => (k === key ? null : k)),
        1600,
      );
    } catch {
      /* Trình duyệt chặn clipboard — bỏ qua, nhân viên có thể copy thủ công. */
    }
  };

  /** Phần đầu chung của mọi tin nhắn báo khách. */
  const messageHeader = [
    `📱 BÁO GIÁ TRẢ GÓP — ${info.title}`,
    `• Giá máy: ${formatVND(price)}`,
    `• Trả trước: ${formatVND(down)} (${Math.round(downRatio * 100)}%)`,
    `• Khoản trả góp: ${formatVND(loan)}`,
    ...(isHomeCredit ? [`• Lãi suất: ${formatRate(rate)}/tháng`] : []),
  ];

  /** Tin nhắn báo khách cho MỘT kỳ hạn cụ thể. */
  const messageForTerm = (months: number, r: TraGopResult) =>
    [
      ...messageHeader,
      `• Kỳ hạn: ${months} tháng`,
      `➡️ Góp mỗi tháng: ${formatVND(r.monthly)}`,
      `➡️ Tổng góp (gồm lãi): ${formatVND(r.total)}`,
      ``,
      `*${TRA_GOP_DISCLAIMER}`,
    ].join("\n");

  /** Tin nhắn báo khách cho MỘT ngân hàng (thẻ tín dụng, không tính góp/tháng). */
  const messageForBank = (b: BankCreditCardOption) =>
    [
      ...messageHeader,
      `• Ngân hàng: ${b.bank}`,
      `• Hình thức: ${b.model}`,
      `• Phí/lãi ước tính: ${b.fee}`,
      ...(b.term === "—" ? [] : [`• Kỳ hạn: ${b.term}`]),
      ``,
      `*${TRA_GOP_DISCLAIMER}`,
    ].join("\n");

  /** Tin nhắn gồm TẤT CẢ kỳ hạn, hoặc điều kiện nếu hình thức không tính được. */
  const messageAll = [
    ...messageHeader,
    ``,
    ...(config
      ? rows.map(
          (r) =>
            `▪️ ${r.months} tháng: góp ${formatVND(r.monthly)}/tháng · tổng ${formatVND(
              r.total,
            )}`,
        )
      : info.points.map((p) => `▪️ ${p}`)),
    ``,
    `*${TRA_GOP_DISCLAIMER}`,
  ].join("\n");

  // Mục "Làm thẻ TPBank" chỉ cần dòng TPBank, mục "Quẹt thẻ" hiện mọi ngân hàng
  const banks =
    info.id === "tpbank"
      ? bankCreditCardOptions.filter((b) => b.bank === "TPBank")
      : bankCreditCardOptions;

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,360px)_1fr] lg:gap-8">
      {/* ------------------------------------------------------------------ */}
      {/* Cột trái: đầu vào                                                    */}
      {/* ------------------------------------------------------------------ */}
      <div className="flex flex-col gap-5 rounded-media bg-surface p-5 shadow-sm sm:p-6">
        {/* Số tiền máy */}
        <MoneyField
          label="Số tiền máy"
          icon={Smartphone}
          value={price}
          onChange={(v) => {
            const next = clampMoney(v);
            setPrice(next);
            if (down > next) setDown(next);
          }}
        />

        {/* Tiền trả trước */}
        <div>
          <MoneyField
            label="Tiền trả trước"
            icon={Wallet}
            value={down}
            onChange={(v) => setDown(clampMoney(v, price))}
          />
          <div className="mt-2 flex flex-wrap gap-1.5">
            {[0.2, 0.3, 0.5].map((pct) => (
              <Button
                key={pct}
                type="button"
                size="sm"
                variant="outline"
                className="h-7 px-2.5 text-xs"
                onClick={() => setDown(clampMoney(Math.round(price * pct), price))}
              >
                {Math.round(pct * 100)}%
              </Button>
            ))}
            <span className="ml-auto self-center text-xs text-muted-foreground">
              {price > 0 ? `${Math.round(downRatio * 100)}% giá máy` : "—"}
            </span>
          </div>
        </div>

        {/* Loại trả góp */}
        <div>
          <label className="mb-2 block text-sm font-semibold text-foreground">
            Loại trả góp
          </label>
          <Select
            value={method}
            onValueChange={setMethod}
          >
            <SelectTrigger className="h-11 w-full" aria-label="Loại trả góp">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {PAYMENT_METHODS.map((m) => (
                <SelectItem key={m.id} value={m.id}>
                  {m.title}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Mức lãi Home Credit */}
        {isHomeCredit && (
          <div>
            <div className="mb-2 text-sm font-semibold text-foreground">
              Mức lãi (tuỳ giá trị máy)
            </div>
            <div className="flex flex-wrap gap-1.5">
              {HOME_CREDIT_RATES.map((r) => (
                <Button
                  key={r}
                  type="button"
                  size="sm"
                  variant={r === rate ? "default" : "outline"}
                  aria-pressed={r === rate}
                  disabled={tierRate !== null && r !== rate}
                  onClick={() => setPickedRate(r)}
                >
                  {formatRate(r)}
                </Button>
              ))}
            </div>
          </div>
        )}

        {/* Khoản trả góp (tính ra) */}
        <div className="rounded-xl bg-secondary p-4">
          <div className="text-xs text-muted-foreground">
            Khoản trả góp (máy − trả trước)
          </div>
          <div className="mt-1 text-2xl font-bold text-foreground">
            {formatVND(loan)}
          </div>
        </div>

        {/* Cảnh báo trả trước tối thiểu */}
        {belowMinDown && (
          <div className="flex items-start gap-2 rounded-lg border border-warning/40 bg-warning-soft p-3 text-body text-warning-ink">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
            <span>
              {info.title} yêu cầu trả trước tối thiểu{" "}
              <strong>{Math.round(minDown * 100)}%</strong> — tức{" "}
              <strong>{formatVND(minDownAmount)}</strong>.
            </span>
          </div>
        )}
      </div>

      {/* ------------------------------------------------------------------ */}
      {/* Cột phải: bảng kết quả + báo khách                                  */}
      {/* ------------------------------------------------------------------ */}
      <div className="flex flex-col gap-4">
        <div className="rounded-media bg-surface p-5 shadow-sm sm:p-6">
          <h2 className="!text-h3 font-semibold text-foreground">{info.title}</h2>
          <p className="mt-1 text-sm font-medium text-foreground">{info.tags.join(" · ")}</p>
          <ul className="mt-3 space-y-1 text-sm text-muted-foreground">
            {[...(config?.points ?? info.points), ...(config ? [config.note] : [])].map((p) => (
              <li key={p} className="flex gap-1.5">
                <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-foreground/60" />
                <span>{p}</span>
              </li>
            ))}
          </ul>

          {info.tab === "the-tin-dung" && (
            <BankList
              banks={banks}
              copiedKey={copiedKey}
              onCopy={(b) => copy(messageForBank(b), `bank-${b.bank}`)}
            />
          )}

          {config && (
            <>

              {/* Bảng cho màn hình ≥ sm */}
              <div className="mt-4 hidden overflow-x-auto sm:block">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="whitespace-nowrap">Kỳ hạn</TableHead>
                      <TableHead className="whitespace-nowrap text-right">
                        Góp/tháng
                      </TableHead>
                      <TableHead className="whitespace-nowrap text-right">
                        Tiền lãi
                      </TableHead>
                      <TableHead className="whitespace-nowrap text-right">
                        Tổng góp
                      </TableHead>
                      <TableHead className="text-right">Báo khách</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {rows.map((r) => {
                      const key = `${method}-${r.months}`;
                      return (
                        <TableRow key={r.months}>
                          <TableCell className="font-semibold text-foreground">
                            {r.months} tháng
                          </TableCell>
                          <TableCell className="text-right font-semibold text-foreground">
                            {formatVND(r.monthly)}
                          </TableCell>
                          <TableCell className="text-right text-muted-foreground">
                            {formatVND(r.interest)}
                          </TableCell>
                          <TableCell className="text-right text-muted-foreground">
                            {formatVND(r.total)}
                          </TableCell>
                          <TableCell className="text-right">
                            <Button
                              type="button"
                              size="sm"
                              variant="ghost"
                              className="h-8 px-2"
                              onClick={() => copy(messageForTerm(r.months, r), key)}
                              aria-label={`Copy báo giá ${r.months} tháng`}
                            >
                              {copiedKey === key ? (
                                <Check className="size-4 text-success" />
                              ) : (
                                <Copy className="h-4 w-4" />
                              )}
                            </Button>
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </div>

              {/* Danh sách thẻ cho mobile */}
              <div className="mt-4 grid gap-3 sm:hidden">
                {rows.map((r) => {
                  const key = `${method}-${r.months}`;
                  return (
                    <div
                      key={r.months}
                      className="rounded-xl border border-border bg-secondary/40 p-4"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-semibold text-foreground">
                          Kỳ hạn {r.months} tháng
                        </span>
                        <Button
                          type="button"
                          size="sm"
                          variant="outline"
                          className="h-8 gap-1.5 px-2.5"
                          onClick={() => copy(messageForTerm(r.months, r), key)}
                          aria-label={`Copy báo giá ${r.months} tháng`}
                        >
                          {copiedKey === key ? (
                            <>
                              <Check className="size-4 text-success" />
                              Đã copy
                            </>
                          ) : (
                            <>
                              <Copy className="h-4 w-4" />
                              Báo khách
                            </>
                          )}
                        </Button>
                      </div>

                      <div className="mt-3 flex items-baseline justify-between gap-2">
                        <span className="text-xs text-muted-foreground">Góp/tháng</span>
                        <span className="text-lg font-bold text-foreground">
                          {formatVND(r.monthly)}
                        </span>
                      </div>
                      <div className="mt-1.5 flex items-baseline justify-between gap-2 text-sm">
                        <span className="text-muted-foreground">Tiền lãi</span>
                        <span className="font-medium text-foreground">
                          {formatVND(r.interest)}
                        </span>
                      </div>
                      <div className="mt-1.5 flex items-baseline justify-between gap-2 text-sm">
                        <span className="text-muted-foreground">Tổng góp</span>
                        <span className="font-medium text-foreground">
                          {formatVND(r.total)}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>

              <p className="mt-3 text-xs text-muted-foreground">
                * &quot;Tổng góp&quot; là tổng các kỳ trả góp (khoản vay + lãi), chưa gồm
                tiền trả trước.
              </p>
            </>
          )}
        </div>

        {/* Nút copy toàn bộ báo giá */}
        <div className="flex flex-col items-start gap-3 rounded-2xl border border-border bg-secondary/40 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-2 text-sm text-muted-foreground">
            <Info className="mt-0.5 h-4 w-4 shrink-0" />
            <span>
              {config
                ? "Copy nguyên bảng báo giá (đủ mọi kỳ hạn) để gửi khách qua Zalo."
                : "Copy thông tin hình thức này để gửi khách qua Zalo."}
            </span>
          </div>
          <Button
            type="button"
            size="lg"
            className="h-11 shrink-0 font-semibold"
            onClick={() => copy(messageAll, "all")}
          >
            {copiedKey === "all" ? (
              <>
                <Check className="mr-2 h-5 w-5" />
                Đã copy!
              </>
            ) : (
              <>
                <Copy className="mr-2 h-5 w-5" />
                Copy tin nhắn báo khách
              </>
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Biểu phí thẻ tín dụng theo ngân hàng (tham khảo, không tính góp/tháng)       */
/* -------------------------------------------------------------------------- */

function BankList({
  banks,
  copiedKey,
  onCopy,
}: {
  banks: BankCreditCardOption[];
  copiedKey: string | null;
  onCopy: (bank: BankCreditCardOption) => void;
}) {
  return (
    <>
      <ul className="mt-4 divide-y divide-border border-y border-border">
        {banks.map((b) => (
          <li key={b.bank} className="flex items-center gap-3 py-3 text-sm">
            <div className="grid min-w-0 flex-1 gap-x-4 gap-y-0.5 sm:grid-cols-[6.5rem_1fr_1.4fr_7rem]">
              <span className="font-semibold text-foreground">{b.bank}</span>
              <span className="text-muted-foreground">{b.model}</span>
              <span className="text-foreground">{b.fee}</span>
              <span className="text-muted-foreground">
                <span className="sm:hidden">Kỳ hạn: </span>
                {b.term}
              </span>
            </div>
            <Button
              type="button"
              size="sm"
              variant="ghost"
              className="h-9 shrink-0 px-2.5"
              onClick={() => onCopy(b)}
              aria-label={`Copy báo giá thẻ ${b.bank}`}
            >
              {copiedKey === `bank-${b.bank}` ? (
                <Check className="size-4 text-success" />
              ) : (
                <Copy className="h-4 w-4" />
              )}
            </Button>
          </li>
        ))}
      </ul>
      <p className="mt-3 text-xs text-muted-foreground">
        * Phí tham khảo, thay đổi theo ngân hàng và đối tác. Xác nhận lại trước khi chốt với
        khách.
      </p>
    </>
  );
}

/* -------------------------------------------------------------------------- */
/* Ô nhập tiền dùng chung (có định dạng nhóm nghìn)                            */
/* -------------------------------------------------------------------------- */

function MoneyField({
  label,
  icon: Icon,
  value,
  onChange,
}: {
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  value: number;
  onChange: (value: number) => void;
}) {
  return (
    <div>
      <label className="mb-2 block text-sm font-semibold text-foreground">
        {label}
      </label>
      <div className="relative">
        <Icon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          type="text"
          inputMode="numeric"
          className="h-11 pl-9 font-semibold"
          value={value ? value.toLocaleString("vi-VN") : ""}
          placeholder="0"
          onChange={(e) => onChange(parseDigits(e.target.value))}
          aria-label={label}
        />
        <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">
          đ
        </span>
      </div>
    </div>
  );
}
