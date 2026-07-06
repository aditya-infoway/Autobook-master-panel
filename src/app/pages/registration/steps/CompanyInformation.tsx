// Import Dependencies
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import {
  BuildingOffice2Icon,
  EnvelopeIcon,
  PhoneIcon,
  UserIcon,
} from "@heroicons/react/24/outline";
import { useNavigate } from "react-router";

// Local Imports
import { Listbox } from "@/components/shared/form/StyledListbox";
import { Input, Textarea } from "@/components/ui";
import { useAddProductFormContext } from "../AddProductFormContext";
import {
  countries,
  districtsByState,
  statesByCountry,
  talukasByDistrict,
} from "../constants";
import { companySchema, CompanyType } from "../schema";
import { StepActions } from "../components/StepActions";

// ----------------------------------------------------------------------

export function CompanyInformation({
  setCurrentStep,
}: {
  setCurrentStep: React.Dispatch<React.SetStateAction<number>>;
  setFinished?: React.Dispatch<React.SetStateAction<boolean>>;
}) {
  const navigate = useNavigate();
  const { state, dispatch } = useAddProductFormContext();

  const {
    register,
    handleSubmit,
    control,
    watch,
    setValue,
    formState: { errors },
  } = useForm<CompanyType>({
    resolver: yupResolver(companySchema),
    defaultValues: state.formData.company,
  });

  const selectedCountry = watch("country");
  const selectedState = watch("state");
  const selectedDistrict = watch("district");

  const states = statesByCountry[selectedCountry] || [];
  const districts = districtsByState[selectedState] || [];
  const talukas = talukasByDistrict[selectedDistrict] || [];

  const onSubmit = (data: CompanyType) => {
    dispatch({ type: "SET_FORM_DATA", payload: { company: data } });
    dispatch({ type: "SET_STEP_STATUS", payload: { company: { isDone: true } } });
    setCurrentStep(1);
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      autoComplete="off"
      className="flex grow flex-col"
    >
      <div className="grow space-y-4">
        <Input
          {...register("companyName")}
          label="Company Name"
          placeholder="Enter company name"
          prefix={<BuildingOffice2Icon className="size-5" strokeWidth="1" />}
          error={errors.companyName?.message}
        />

        <Textarea
          {...register("companyAddress")}
          label="Company Address"
          placeholder="Enter company address"
          rows={3}
          error={errors.companyAddress?.message}
        />

        <div className="grid gap-4 sm:grid-cols-2">
          <Input
            {...register("contactNumber")}
            label="Business Contact Number"
            type="tel"
            placeholder="Enter 10-digit mobile number"
            prefix={<PhoneIcon className="size-5" strokeWidth="1" />}
            error={errors.contactNumber?.message}
          />
          <Input
            {...register("businessEmail")}
            label="Business Gmail"
            type="email"
            placeholder="Enter business Gmail"
            prefix={<EnvelopeIcon className="size-5" strokeWidth="1" />}
            error={errors.businessEmail?.message}
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <Input
            {...register("ownerName")}
            label="Owner Name"
            placeholder="Enter owner name"
            prefix={<UserIcon className="size-5" strokeWidth="1" />}
            error={errors.ownerName?.message}
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <Input
            {...register("ownerContactNumber")}
            label="Owner Contact Number"
            type="tel"
            placeholder="Enter 10-digit mobile number"
            prefix={<PhoneIcon className="size-5" strokeWidth="1" />}
            error={errors.ownerContactNumber?.message}
          />
          <Input
            {...register("ownerEmail")}
            label="Owner Email ID"
            type="email"
            placeholder="Enter owner email"
            prefix={<EnvelopeIcon className="size-5" strokeWidth="1" />}
            error={errors.ownerEmail?.message}
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <Controller
            control={control}
            name="country"
            render={({ field: { value, onChange, ...rest } }) => (
              <Listbox
                data={countries}
                value={countries.find((item) => item.id === value) || null}
                onChange={(item) => {
                  onChange(item.id);
                  setValue("state", "");
                  setValue("district", "");
                  setValue("taluka", "");
                }}
                label="Country"
                placeholder="Select country"
                displayField="label"
                error={errors.country?.message}
                {...rest}
              />
            )}
          />
          <Controller
            control={control}
            name="state"
            render={({ field: { value, onChange, ...rest } }) => (
              <Listbox
                data={states}
                value={states.find((item) => item.id === value) || null}
                onChange={(item) => {
                  onChange(item.id);
                  setValue("district", "");
                  setValue("taluka", "");
                }}
                label="State"
                placeholder="Select state"
                displayField="label"
                error={errors.state?.message}
                inputProps={{ disabled: !selectedCountry }}
                {...rest}
              />
            )}
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <Controller
            control={control}
            name="district"
            render={({ field: { value, onChange, ...rest } }) => (
              <Listbox
                data={districts}
                value={districts.find((item) => item.id === value) || null}
                onChange={(item) => {
                  onChange(item.id);
                  setValue("taluka", "");
                }}
                label="District"
                placeholder="Select district"
                displayField="label"
                error={errors.district?.message}
                inputProps={{ disabled: !selectedState }}
                {...rest}
              />
            )}
          />
          <Controller
            control={control}
            name="taluka"
            render={({ field: { value, onChange, ...rest } }) => (
              <Listbox
                data={talukas}
                value={talukas.find((item) => item.id === value) || null}
                onChange={(item) => onChange(item.id)}
                label="Taluka"
                placeholder="Select taluka"
                displayField="label"
                error={errors.taluka?.message}
                inputProps={{ disabled: !selectedDistrict }}
                {...rest}
              />
            )}
          />
        </div>
      </div>

      <StepActions
        onCancel={() => navigate("/dashboards/home")}
        submitLabel="Next"
      />
    </form>
  );
}
