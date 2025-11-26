export const UploadImageKakfaEvent = 'image.upload';
export const PartnerVerificationKafkaEvent = 'partner.verification';

export const OrderPlaceKafkaEvent = 'order.placed';
export const OrderCreatedKafkaEvent = 'order.created';
export const OrderPickedKafkaEvent = 'order.picked';
export const OrderDeliveredKafkaEvent = 'order.delivered';
export const OrderReadyKafkaEvent = 'order.ready';
export const OrderFinishedKafkaEvent = 'order.finished';

export const RestaurantAccepetKafkaEvent = 'restaurant.accept';
export const RestaurantCancelKafKaEvent = 'restaurant.cancel';
export const RestaurantVerifyKafKaEvent = 'restaurant.order.verify';

export const UserVerifyKafkaEvent = 'user.order.verify';
export const UserCancelKafkaEvent = 'user.order.cancel';

export const DriverRejectedKafkaEvent = 'driver.rejected';
export const DriverRequestedKafkaEvent = 'driver.requested';
export const DriverCancelledKafkaEvent = 'driver.cancelled';
export const DriverAcceptedKafkaEvent = 'driver.accepted';
export const DriverTimeoutKafkaEvent = 'driver.timeout';
export const DriverCancelKafkaEvent = 'driver.cancel';

export const PaymentCreated = 'payment.created';
export const PaymentVerified = 'payment.verified';
export const PaymentFailed = 'payment.failed';
export const SystemFailureKafkaEvent = 'system.failure';

export const LiveLocatioUpdateKafkaEvent = 'live.location';

export enum PaymentStatus {
  FAILED = 'payment.failed',
  AUTHORISED = 'payment.authorized',
  CAPTURED = 'payment.captured',
}

export interface PaymentEvent {
  entity: string;
  account_id: string;
  event: PaymentStatus;
  contains: string[];
  payload: {
    payment: {
      entity: {
        id: string;
        entity: string;
        amount: number;
        currency: string;
        status: string;
        order_id: string;
        invoice_id: string | null;
        international: boolean;
        method: string;
        amount_refunded: number;
        refund_status: string | null;
        captured: boolean;
        description: string | null;
        card_id: string | null;
        bank: string;
        wallet: string | null;
        vpa: string | null;
        email: string;
        contact: string;
        notes: {
          requestId: string;
        };
        fee: number | null;
        tax: number | null;
        error_code: string;
        error_description: string;
        error_source: string;
        error_step: string;
        error_reason: string;
        acquirer_data: {
          bank_transaction_id: string | null;
        };
        created_at: number;
      };
    };
  };
  created_at: number;
}
