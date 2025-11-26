import { OrderStatus } from "./order";

export const PhoneUpdatedKafkaEvent = "phone.update";

export const UploadImageKakfaEvent = "image.upload";
export const PartnerVerificationKafkaEvent = "partner.verification";

export const OrderPlaceKafkaEvent = "order.placed";
export const OrderCreatedKafkaEvent = "order.created";
export const OrderPickedKafkaEvent = "order.picked";
export const OrderDeliveredKafkaEvent = "order.delivered";
export const OrderReadyKafkaEvent = "order.ready";
export const OrderFinishedKafkaEvent = "order.finished";

export const RestaurantAccepetKafkaEvent = "restaurant.accepted";
export const RestaurantRejectKafKaEvent = "restaurant.rejected";

export const RestaurantVerifyKafKaEvent = "restaurant.order.verify";
export const RestaurantRegisteredKafkaEvent = "restaurant.registered";
export const RestaurantDisableKafkaEvent = "restaurant.disable";

export const UserVerifyKafkaEvent = "user.order.verify";
export const UserCancelKafkaEvent = "user.order.cancel";

export const DriverRegisteredKafkaEvent = "driver.registered";
export const DriverDisabledKafkaEvent = "driver.disabled";

export const DriverRequestedKafkaEvent = "driver.requested";
export const DriverAcceptedKafkaEvent = "driver.accepted";

export const DriverRejectedKafkaEvent = "driver.rejected";
export const DriverCancelledKafkaEvent = "driver.cancelled";
export const DriverTimeoutKafkaEvent = "driver.timeout";
export const DriverCancelKafkaEvent = "driver.cancel";


export const SystemFailureKafkaEvent = "system.failure";

export const LiveLocatioUpdateKafkaEvent = "live.location";


export const PaymentInitializedKafkaEvent='payment.initialize'
export const PaymentVerifiedKafkaEvent = "payment.verified";



export const KafkaEventToOrderStatusMap: Record<string, OrderStatus> = {
  [OrderCreatedKafkaEvent]: OrderStatus.CREATED,
  [RestaurantAccepetKafkaEvent]: OrderStatus.ACCEPTED_BY_RESTAURANT,
  [RestaurantRejectKafKaEvent]: OrderStatus.REJECTED_BY_RESTAURANT,
  [OrderReadyKafkaEvent]: OrderStatus.ORDER_READY,
  [UserCancelKafkaEvent]: OrderStatus.USER_CANCELLED,
  [OrderPickedKafkaEvent]: OrderStatus.ORDER_PICKED,
  [OrderDeliveredKafkaEvent]: OrderStatus.ORDER_DELIVERED,
  [OrderFinishedKafkaEvent]: OrderStatus.ORDER_FINISHED,
  [SystemFailureKafkaEvent]: OrderStatus.ORDER_FAILED,
};
