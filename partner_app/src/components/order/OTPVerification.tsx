import { useState } from "react";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import { Button } from "@/components/ui/button";
import { CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface OTPVerificationProps {
  title: string;
  description: string;
  onVerify: (otp: string) => void;
  isVerified?: boolean;
}

export const OTPVerification = ({
  title,
  description,
  onVerify,
  isVerified = false,
}: OTPVerificationProps) => {
  const [otp, setOtp] = useState("");
  const [isLoading, setLoading] = useState(false);
  const handleVerify = () => {
    if (otp.length === 6) {
      setLoading(true);
      onVerify(otp);
      setLoading(false);
    }
  };

  if (isVerified) {
    return (
      <div className="glass-card rounded-xl p-4 border-success/30">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-success/20 flex items-center justify-center">
            <CheckCircle2 className="w-5 h-5 text-success" />
          </div>
          <div>
            <h3 className="font-semibold text-foreground">{title}</h3>
            <p className="text-sm text-success">Verified Successfully</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="glass-card rounded-xl p-4">
      <h3 className="font-semibold text-foreground mb-2">{title}</h3>
      <p className="text-sm text-muted-foreground mb-4">{description}</p>

      <div className="flex flex-col gap-4">
        <div className="flex justify-center">
          <InputOTP
            maxLength={6}
            value={otp}
            onChange={(value) => setOtp(value)}
          >
            <InputOTPGroup>
              <InputOTPSlot index={0} className="w-12 h-12 text-lg" />
              <InputOTPSlot index={1} className="w-12 h-12 text-lg" />
              <InputOTPSlot index={2} className="w-12 h-12 text-lg" />
              <InputOTPSlot index={3} className="w-12 h-12 text-lg" />
              <InputOTPSlot index={4} className="w-12 h-12 text-lg" />
              <InputOTPSlot index={5} className="w-12 h-12 text-lg" />
            </InputOTPGroup>
          </InputOTP>
        </div>

        <Button
          onClick={handleVerify}
          disabled={otp.length !== 6 || isLoading}
          className={cn(
            "w-full",
            otp.length === 6 ? "bg-primary text-primary-foreground" : ""
          )}
        >
          Verify OTP
        </Button>
      </div>
    </div>
  );
};
