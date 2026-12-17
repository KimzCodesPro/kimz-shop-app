import { useTranslation } from "@/hooks";
import IconBadge from "../../display/IconBadge/IconBadge";
import StatusPill from "../../feedback/StatusPill/StatusPill";
import InfoCard from "../InfoCard/InfoCard";
import { PaymentCardProps } from "./PaymentCard.types";

const PaymentCard = ({
  cardNumber,
  cardType,
  expiryDate,
  variant = "info",
  isSelected,
  isDefault,
  onPress,
  style,
}: PaymentCardProps) => {
  const { t } = useTranslation();
  const formattedCardNumber = `•••• •••• •••• ${cardNumber}`;

  return (
    <InfoCard onPress={onPress} style={style} isSelected={isSelected}>
      <InfoCard.Leading
        title={formattedCardNumber}
        description={`${cardType} · ${t("common_paymentExpires", { date: expiryDate })}`}
      />
      <InfoCard.Trailing>
        <IconBadge icon="credit-card" variant={variant} />
        {isDefault && (
          <StatusPill icon="check" label={t("common_default")} color="info" />
        )}
      </InfoCard.Trailing>
    </InfoCard>
  );
};

export default PaymentCard;
