import { CAFE_INFO } from "@/data/cafe";
import { getItemUnitPrice, type SubmittedOrder } from "@/store/preorder-store";

export function formatINR(amount: number): string {
  return `₹${amount.toLocaleString("en-IN")}`;
}

export function buildOrderWhatsAppUrl(ticket: SubmittedOrder): string {
  const modeLabel =
    ticket.orderMode === "dine-in"
      ? ticket.tableNumber
        ? `Dine-In (Table #${ticket.tableNumber})`
        : `Dine-In (${ticket.seatingPreference || "Any Table"})`
      : "Counter Pickup";

  const lines = ticket.items.map((item, idx) => {
    const unit = getItemUnitPrice(item);
    const jainTag = item.isJain ? " [JAIN]" : "";
    const addonsText =
      item.addons.length > 0
        ? ` + ${item.addons.map((a) => a.name).join(", ")}`
        : "";
    const noteText = item.note ? ` (Note: ${item.note})` : "";
    return `${idx + 1}. ${item.qty}x ${item.name}${jainTag}${addonsText}${noteText} — ${formatINR(unit * item.qty)}`;
  });

  const message = [
    `*STORIES CAFE — NEW PRE-ORDER*`,
    `Ticket ID: *${ticket.orderId}*`,
    `Mode: *${modeLabel}*`,
    ...(ticket.tableNumber ? [`Table QR: *Table #${ticket.tableNumber}*`] : []),
    `Arrival Time: *${ticket.timeSlot}*`,
    `Guest: ${ticket.customerName} (${ticket.customerPhone})`,
    ``,
    `*Order Items:*`,
    ...lines,
    ``,
    ...(ticket.notes ? [`Special Note: ${ticket.notes}`, ``] : []),
    `*Total Payable at Counter: ${formatINR(ticket.total)}*`,
    `Payment: Pay at Counter`,
  ].join("\n");

  return `https://wa.me/${CAFE_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function buildTableInquiryWhatsAppUrl(params: {
  name: string;
  phone: string;
  guests: string;
  date: string;
  time: string;
  space: string;
  notes?: string;
}): string {
  const message = [
    `*STORIES CAFE — TABLE / HANGOUT INQUIRY*`,
    `Name: ${params.name}`,
    `Phone: ${params.phone}`,
    `Guests: ${params.guests}`,
    `Date & Time: ${params.date} at ${params.time}`,
    `Preferred Space: ${params.space}`,
    ...(params.notes ? [`Notes: ${params.notes}`] : []),
  ].join("\n");

  return `https://wa.me/${CAFE_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
