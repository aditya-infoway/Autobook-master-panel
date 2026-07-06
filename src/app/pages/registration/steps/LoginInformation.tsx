// Import Dependencies
import { useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { EnvelopeIcon, LockClosedIcon } from "@heroicons/react/24/outline";
import { useNavigate } from "react-router";

// Local Imports
import { Input } from "@/components/ui";
import { useAddProductFormContext } from "../AddProductFormContext";
import { loginSchema, LoginType } from "../schema";
import { StepActions } from "../components/StepActions";

// ----------------------------------------------------------------------

export function LoginInformation({
  setCurrentStep,
  setFinished,
}: {
  setCurrentStep: React.Dispatch<React.SetStateAction<number>>;
  setFinished: React.Dispatch<React.SetStateAction<boolean>>;
}) {
  const navigate = useNavigate();
  const { state, dispatch } = useAddProductFormContext();
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginType>({
    resolver: yupResolver(loginSchema),
    defaultValues: state.formData.login,
  });

  const onSubmit = (data: LoginType) => {
    setLoading(true);
    setTimeout(() => {
      dispatch({ type: "SET_FORM_DATA", payload: { login: data } });
      dispatch({ type: "SET_STEP_STATUS", payload: { login: { isDone: true } } });
      setLoading(false);
      setFinished(true);
    }, 1000);
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      autoComplete="off"
      className="flex grow flex-col"
    >
      <div className="grow space-y-4">
        <Input
          {...register("companyEmail")}
          label="Company Email ID"
          type="email"
          placeholder="Enter company email"
          prefix={<EnvelopeIcon className="size-5" strokeWidth="1" />}
          error={errors.companyEmail?.message}
        />
        <Input
          {...register("password")}
          label="Password"
          type="password"
          placeholder="Enter password"
          prefix={<LockClosedIcon className="size-5" strokeWidth="1" />}
          error={errors.password?.message}
        />
        <Input
          {...register("confirmPassword")}
          label="Confirm Password"
          type="password"
          placeholder="Confirm password"
          prefix={<LockClosedIcon className="size-5" strokeWidth="1" />}
          error={errors.confirmPassword?.message}
        />
      </div>

      <StepActions
        showPrevious
        onPrevious={() => setCurrentStep(1)}
        onCancel={() => navigate("/dashboards/home")}
        submitLabel="Submit Registration"
        loading={loading}
      />
    </form>
  );
}
