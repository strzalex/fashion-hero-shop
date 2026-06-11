import type { ReturnRequest } from "@/types/returns";

export const RESCUE_WINDOW_HOURS = 24;

export function getReturnRequests(): ReturnRequest[] {
  function hoursAgo(n: number): string {
    return new Date(Date.now() - n * 60 * 60 * 1000).toISOString();
  }

  return [
    // ── UrbanEdge (s1) ──
    {
      id: "ret-001",
      orderId: "SF-10055",
      buyerName: "Marek Kowalski",
      buyerEmail: "marek.k@example.com",
      sellerId: "s1",
      productId: "1",
      productName: "Cloud Runner",
      productColor: "Jet Black",
      productSize: 42,
      productImage: "/images/products/product-1.jpg",
      returnReason: "Rozmiar nie pasuje — za duży o pół numeru.",
      status: "pending",
      submittedAt: hoursAgo(3),
    },
    {
      id: "ret-002",
      orderId: "SF-10049",
      buyerName: "Anna Wiśniewska",
      buyerEmail: "anna.w@example.com",
      sellerId: "s1",
      productId: "3",
      productName: "Trail Pacer",
      productColor: "Forest Green",
      productSize: 39,
      productImage: "/images/products/product-3.jpg",
      returnReason: "Produkt nie spełnił oczekiwań — kolor inny niż na zdjęciu.",
      status: "pending",
      submittedAt: hoursAgo(20),
    },
    {
      id: "ret-003",
      orderId: "SF-10041",
      buyerName: "Tomasz Nowak",
      buyerEmail: "tomek.n@example.com",
      sellerId: "s1",
      productId: "1",
      productName: "Cloud Runner",
      productColor: "Stone White",
      productSize: 44,
      productImage: "/images/products/product-9.jpg",
      returnReason: "Produkt wadliwy — odkleja się podeszwa.",
      status: "approved",
      submittedAt: hoursAgo(27),
    },
    // ── Bella Donna (s2) ──
    {
      id: "ret-004",
      orderId: "SF-10058",
      buyerName: "Katarzyna Dąbrowska",
      buyerEmail: "kasia.d@example.com",
      sellerId: "s2",
      productId: "17",
      productName: "Silk Step Flat",
      productColor: "Blush Rose",
      productSize: 38,
      productImage: "/images/products/product-5.jpg",
      returnReason: "Za wąskie — nie mieszczą się stopy.",
      status: "pending",
      submittedAt: hoursAgo(5),
    },
    {
      id: "ret-005",
      orderId: "SF-10052",
      buyerName: "Monika Lewandowska",
      buyerEmail: "monika.l@example.com",
      sellerId: "s2",
      productId: "18",
      productName: "Garden Walk Loafer",
      productColor: "Ivory",
      productSize: 37,
      productImage: "/images/products/product-6.jpg",
      returnReason: "Zmieniłam zdanie — nie pasuje do reszty garderoby.",
      status: "pending",
      submittedAt: hoursAgo(10),
    },
    // ── SportPeak (s3) ──
    {
      id: "ret-006",
      orderId: "SF-10061",
      buyerName: "Piotr Zając",
      buyerEmail: "piotr.z@example.com",
      sellerId: "s3",
      productId: "36",
      productName: "Sprint Pro Trainer",
      productColor: "Electric Blue",
      productSize: 43,
      productImage: "/images/products/product-4.jpg",
      returnReason: "Rozmiar nie pasuje — za mały.",
      status: "pending",
      submittedAt: hoursAgo(1),
    },
    {
      id: "ret-007",
      orderId: "SF-10044",
      buyerName: "Bartłomiej Szymański",
      buyerEmail: "bartek.sz@example.com",
      sellerId: "s3",
      productId: "36",
      productName: "Sprint Pro Trainer",
      productColor: "Anthracite",
      productSize: 42,
      productImage: "/images/products/product-7.jpg",
      returnReason: "Ból stóp przy dłuższym noszeniu.",
      status: "approved",
      submittedAt: hoursAgo(30),
    },
    // ── Modna Szafa (s4) ──
    {
      id: "ret-008",
      orderId: "SF-10059",
      buyerName: "Joanna Kamińska",
      buyerEmail: "joanna.k@example.com",
      sellerId: "s4",
      productId: "59",
      productName: "Cozy Hoodie",
      productColor: "Forest Night",
      productSize: 40,
      productImage: "/images/products/product-8.jpg",
      returnReason: "Rozmiar nie pasuje — za duży.",
      status: "pending",
      submittedAt: hoursAgo(8),
    },
  ];
}

export function getReturnsBySellerId(sellerId: string): ReturnRequest[] {
  return getReturnRequests().filter((r) => r.sellerId === sellerId);
}

export function getReturnById(id: string): ReturnRequest | undefined {
  return getReturnRequests().find((r) => r.id === id);
}

export function isWindowActive(submittedAt: string): boolean {
  const deadline = new Date(submittedAt).getTime() + RESCUE_WINDOW_HOURS * 60 * 60 * 1000;
  return Date.now() < deadline;
}
