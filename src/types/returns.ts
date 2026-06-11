export type ReturnStatus = "pending" | "approved" | "completed";
export type RescueOfferStatus = "pending" | "accepted" | "ignored";

export interface RescueOffer {
  id: string;
  returnRequestId: string;
  sellerId: string;
  replacementProductId: string;
  message: string;
  sentAt: string;
  openedAt?: string;
  convertedAt?: string;
  status: RescueOfferStatus;
}

export interface ReturnRequest {
  id: string;
  orderId: string;
  buyerName: string;
  buyerEmail: string;
  sellerId: string;
  productId: string;
  productName: string;
  productColor: string;
  productSize: number;
  productImage: string;
  returnReason: string;
  status: ReturnStatus;
  submittedAt: string;
}
