import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeftIcon, CheckCircleIcon } from "@heroicons/react/24/outline";
import { DatePicker } from "@/components/shared/form/Datepicker";
import { Radio } from "@/components/ui";
import Select from "react-select";
import { GetCountries, GetState, GetCity } from "react-country-state-city";
import { useLocation } from "react-router-dom";

// ─── SELECT STYLES ──────────────────────────────────────────────────────────

const selectStyles = {
  control: (base: any, state: any) => ({
    ...base,
    minHeight: "42px",
    borderRadius: "0.5rem",
    borderColor: state.isFocused ? "#3b82f6" : "#d1d5db",
    backgroundColor: "white",
    boxShadow: state.isFocused ? "0 0 0 2px rgba(59, 130, 246, 0.2)" : "none",
    "&:hover": {
      borderColor: "#9ca3af",
    },
  }),
  option: (base: any, state: any) => ({
    ...base,
    backgroundColor: state.isFocused ? "#e5e7eb" : "white",
    color: "#1f2937",
    cursor: "pointer",
    "&:active": {
      backgroundColor: "#d1d5db",
    },
  }),
  placeholder: (base: any) => ({
    ...base,
    color: "#9ca3af",
  }),
  singleValue: (base: any) => ({
    ...base,
    color: "#1f2937",
  }),
};

// ─── MAIN COMPONENT ─────────────────────────────────────────────────────────

export default function AddCompany() {
    const navigate = useNavigate();
  const location = useLocation();
  const editData = location.state?.editData || null;
  const isEditMode = !!editData;
  const [currentStep, setCurrentStep] = useState(1);

  // ─── Country/State/City States ──────────────────────────────────────────
  const [countries, setCountries] = useState<any[]>([]);
  const [states, setStates] = useState<any[]>([]);
  const [cities, setCities] = useState<any[]>([]);

 const [formData, setFormData] = useState({
    // Step 1 - Company Information
    companyName: editData?.companyName || "",
    country: editData?.country || null,
    state: editData?.state || null,
    city: editData?.city || null,
    address: editData?.companyAddress || "",
    pincode: editData?.pincode || "",
    contactNo: editData?.contact || "",
    whatsappNo: editData?.whatsappNo || "",
    email: editData?.email || "",
    birthDate: editData?.birthDate || "",
    // Step 2 - Registration
    registrationDate: editData?.registration || "",
    expiryDate: editData?.expiry || "",
    companySize: editData?.companySize || "",
    invoiceAfterOrder: editData?.invoiceAfterOrder || false,
    businessType: editData?.businessType || "",
    moduleType: editData?.moduleType || "",
    workshopType: editData?.workshopType || "Old",
    rtoPosition: editData?.rtoPosition || "Single",
    branchAccess: editData?.branchAccess || "",
    gstNo: editData?.gstNo || "",
    panNo: editData?.panNo || "",
    password: editData?.password || "",
    confirmPassword: editData?.confirmPassword || "",
    // Prefix Settings
    purchasePrefix: editData?.purchasePrefix || "",
    salesPrefix: editData?.salesPrefix || "",
    quotationPrefix: editData?.quotationPrefix || "",
    orderPrefix: editData?.orderPrefix || "",
    bookingPrefix: editData?.bookingPrefix || "",
    invoicePrefix: editData?.invoicePrefix || "",
    docketPrefix: editData?.docketPrefix || "",
    cashPaymentPrefix: editData?.cashPaymentPrefix || "",
    cashReceiptPrefix: editData?.cashReceiptPrefix || "",
    bankPaymentPrefix: editData?.bankPaymentPrefix || "",
    bankReceiptPrefix: editData?.bankReceiptPrefix || "",
    journalPrefix: editData?.journalPrefix || "",
    vehicleSRPrefix: editData?.vehicleSRPrefix || "",
    workshopPurchasePrefix: editData?.workshopPurchasePrefix || "",
    jobCardPrefix: editData?.jobCardPrefix || "",
    workshopInvoicePrefix: editData?.workshopInvoicePrefix || "",
  });

  // Update the page title based on mode
//   const pageTitle = isEditMode ? "Edit Company" : "Add Company";
//   const pageSubtitle = isEditMode ? "Update company details" : "Register a new company";

  // ─── LOAD COUNTRIES ──────────────────────────────────────────────────────
  useEffect(() => {
    const loadCountries = async () => {
      try {
        const countryList = await GetCountries();
        setCountries(countryList);
      } catch (error) {
        console.error("Error loading countries:", error);
      }
    };
    loadCountries();
  }, []);

  // ─── LOAD STATES WHEN COUNTRY CHANGES ──────────────────────────────────
  useEffect(() => {
    const loadStates = async () => {
      if (formData.country) {
        try {
          const stateList = await GetState(formData.country.id);
          setStates(stateList);
        } catch (error) {
          console.error("Error loading states:", error);
          setStates([]);
        }
      } else {
        setStates([]);
      }
      setFormData((prev) => ({ ...prev, state: null, city: null }));
      setCities([]);
    };
    loadStates();
  }, [formData.country]);

  // ─── LOAD CITIES WHEN STATE CHANGES ────────────────────────────────────
  useEffect(() => {
    const loadCities = async () => {
      if (formData.country && formData.state) {
        try {
          const cityList = await GetCity(
            formData.country.id,
            formData.state.id,
          );
          setCities(cityList);
        } catch (error) {
          console.error("Error loading cities:", error);
          setCities([]);
        }
      } else {
        setCities([]);
      }
      setFormData((prev) => ({ ...prev, city: null }));
    };
    loadCities();
  }, [formData.country, formData.state]);

  const handleBack = () => navigate(-1);
  const nextStep = () => setCurrentStep((prev) => Math.min(prev + 1, 3));
  const prevStep = () => setCurrentStep((prev) => Math.max(prev - 1, 1));

const handleSubmit = () => {
  if (isEditMode) {
    console.log("Updating company:", { id: editData.id, ...formData });
  } else {
    console.log("Creating new company:", formData);
  }
  navigate(-1);
};

  const inputClass =
    "mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm dark:border-gray-600 dark:bg-gray-700 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500";
  const labelClass =
    "block text-sm font-medium text-gray-700 dark:text-gray-300";
  const requiredStar = <span className="ml-0.5 text-red-500">*</span>;

  // ---------------- Step 1 ----------------
  const renderStep1 = () => (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
        Company Information
      </h3>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div>
          <label className={labelClass}>Company Name {requiredStar}</label>
          <input
            type="text"
            value={formData.companyName}
            onChange={(e) =>
              setFormData({ ...formData, companyName: e.target.value })
            }
            className={inputClass}
            placeholder="Enter company name"
          />
        </div>
        <div>
          <label className={labelClass}>Country {requiredStar}</label>
          <Select
            options={countries}
            value={formData.country}
            onChange={(option) => setFormData({ ...formData, country: option })}
            getOptionLabel={(option) => option.name}
            getOptionValue={(option) => option.id}
            isLoading={countries.length === 0}
            placeholder="Select Country"
            styles={selectStyles}
            className="mt-1"
          />
        </div>
        <div>
          <label className={labelClass}>State {requiredStar}</label>
          <Select
            options={states}
            value={formData.state}
            onChange={(option) => setFormData({ ...formData, state: option })}
            getOptionLabel={(option) => option.name}
            getOptionValue={(option) => option.id}
            isLoading={states.length === 0 && formData.country}
            isDisabled={!formData.country}
            placeholder={
              formData.country ? "Select State" : "Select Country first"
            }
            styles={selectStyles}
            className="mt-1"
          />
        </div>

        <div>
          <label className={labelClass}>City {requiredStar}</label>
          <Select
            options={cities}
            value={formData.city}
            onChange={(option) => setFormData({ ...formData, city: option })}
            getOptionLabel={(option) => option.name}
            getOptionValue={(option) => option.id}
            isLoading={cities.length === 0 && formData.state}
            isDisabled={!formData.state}
            placeholder={formData.state ? "Select City" : "Select State first"}
            styles={selectStyles}
            className="mt-1"
          />
        </div>
        <div>
          <label className={labelClass}>Address {requiredStar}</label>
          <input
            type="text"
            value={formData.address}
            onChange={(e) =>
              setFormData({ ...formData, address: e.target.value })
            }
            className={inputClass}
            placeholder="Enter address"
          />
        </div>
        <div>
          <label className={labelClass}>Pincode {requiredStar}</label>
          <input
            type="text"
            value={formData.pincode}
            onChange={(e) =>
              setFormData({ ...formData, pincode: e.target.value })
            }
            className={inputClass}
            placeholder="Enter pincode"
          />
        </div>

        <div>
          <label className={labelClass}>Contact No {requiredStar}</label>
          <input
            type="text"
            value={formData.contactNo}
            onChange={(e) =>
              setFormData({ ...formData, contactNo: e.target.value })
            }
            className={inputClass}
            placeholder="Enter contact number"
          />
        </div>
        <div>
          <label className={labelClass}>WhatsApp No {requiredStar}</label>
          <input
            type="text"
            value={formData.whatsappNo}
            onChange={(e) =>
              setFormData({ ...formData, whatsappNo: e.target.value })
            }
            className={inputClass}
            placeholder="Enter WhatsApp number"
          />
        </div>
        <div>
          <label className={labelClass}>Email {requiredStar}</label>
          <input
            type="email"
            value={formData.email}
            onChange={(e) =>
              setFormData({ ...formData, email: e.target.value })
            }
            className={inputClass}
            placeholder="Enter email"
          />
        </div>

        <div>
          <label className={labelClass}>Birth Date</label>
          <DatePicker
            value={formData.birthDate}
            onChange={(val: any) =>
              setFormData({ ...formData, birthDate: val })
            }
            placeholder="DD-MM-YYYY"
            options={{ dateFormat: "d-m-Y", disableMobile: true }}
          />
        </div>
      </div>
    </div>
  );

  // ---------------- Step 2 ----------------
  const renderStep2 = () => (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
        Registration Details
      </h3>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div>
          <label className={labelClass}>Registration Date {requiredStar}</label>
          <DatePicker
            value={formData.registrationDate}
            onChange={(val: any) =>
              setFormData({ ...formData, registrationDate: val })
            }
            placeholder="DD-MM-YYYY"
            options={{ dateFormat: "d-m-Y", disableMobile: true }}
          />
        </div>
        <div>
          <label className={labelClass}>Expiry Date {requiredStar}</label>
          <DatePicker
            value={formData.expiryDate}
            onChange={(val: any) =>
              setFormData({ ...formData, expiryDate: val })
            }
            placeholder="DD-MM-YYYY"
            options={{ dateFormat: "d-m-Y", disableMobile: true }}
          />
        </div>
        <div>
          <label className={labelClass}>Company Size {requiredStar}</label>
          <select
            value={formData.companySize}
            onChange={(e) =>
              setFormData({ ...formData, companySize: e.target.value })
            }
            className={inputClass}
          >
            <option value="">Select Company Size</option>
            <option value="0-5">0-5</option>
            <option value="5-10">5-10</option>
            <option value="10-15">10-15</option>
            <option value="15-other">15-Other</option>
          </select>
        </div>

        <div>
          <label className={labelClass}>
            Invoice after order {requiredStar}
          </label>
          <div className="mt-1 flex h-[42px] items-center gap-3">
            <button
              type="button"
              onClick={() =>
                setFormData({
                  ...formData,
                  invoiceAfterOrder: !formData.invoiceAfterOrder,
                })
              }
              className={`relative h-7 w-14 cursor-pointer rounded-full transition-colors ${
                formData.invoiceAfterOrder
                  ? "bg-primary-600"
                  : "bg-gray-300 dark:bg-gray-600"
              }`}
            >
              <span
                className={`absolute top-1 h-5 w-5 rounded-full bg-white transition-all ${
                  formData.invoiceAfterOrder ? "left-8" : "left-1"
                }`}
              />
            </button>
          </div>
        </div>
        <div>
          <label className={labelClass}>Business Type {requiredStar}</label>
          <select
            value={formData.businessType}
            onChange={(e) =>
              setFormData({ ...formData, businessType: e.target.value })
            }
            className={inputClass}
          >
            <option value="">Select Business Type</option>
            <option value="2 Wheeler">2 Wheeler</option>
            <option value="4 Wheeler">4 Wheeler</option>
            <option value="Tractor">Tractor</option>
            <option value="Commercial">Commercial</option>
          </select>
        </div>
        <div>
          <label className={labelClass}>Module Type {requiredStar}</label>
          <select
            value={formData.moduleType}
            onChange={(e) => {
              const value = e.target.value;
              setFormData((prev) => ({
                ...prev,
                moduleType: value,
                workshopType: value === "Workshop" ? prev.workshopType : "Old",
              }));
            }}
            className={inputClass}
          >
            <option value="">Select Module</option>
            <option value="Sales">Sales</option>
            <option value="Workshop">Workshop</option>
            <option value="HRMS">HRMS</option>
          </select>
        </div>

        {formData.moduleType === "Workshop" && (
          <div>
            <label className={labelClass}>Workshop Type {requiredStar}</label>
            <div className="mt-1 flex h-[42px] items-center gap-4">
              <Radio
                name="workshopType"
                value="Old"
                checked={formData.workshopType === "Old"}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                  setFormData({ ...formData, workshopType: e.target.value })
                }
                label="Old"
              />
              <Radio
                name="workshopType"
                value="Custom"
                checked={formData.workshopType === "Custom"}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                  setFormData({ ...formData, workshopType: e.target.value })
                }
                label="Custom"
              />
            </div>
          </div>
        )}
        <div>
          <label className={labelClass}>RTO Position {requiredStar}</label>
          <div className="mt-1 flex h-[42px] items-center gap-4">
            <Radio
              name="rtoPosition"
              value="Single"
              checked={formData.rtoPosition === "Single"}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                setFormData({ ...formData, rtoPosition: e.target.value })
              }
              label="Single Department"
            />
            <Radio
              name="rtoPosition"
              value="Both"
              checked={formData.rtoPosition === "Both"}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                setFormData({ ...formData, rtoPosition: e.target.value })
              }
              label="Both Department"
            />
          </div>
        </div>

        <div>
          <label className={labelClass}>Branch Access {requiredStar}</label>
          <input
            type="text"
            value={formData.branchAccess}
            onChange={(e) =>
              setFormData({ ...formData, branchAccess: e.target.value })
            }
            className={inputClass}
            placeholder="Enter branch access"
          />
        </div>
        <div>
          <label className={labelClass}>GST No. {requiredStar}</label>
          <input
            type="text"
            value={formData.gstNo}
            onChange={(e) =>
              setFormData({ ...formData, gstNo: e.target.value })
            }
            className={inputClass}
            placeholder="Enter GST number"
          />
        </div>
        <div>
          <label className={labelClass}>PAN No. {requiredStar}</label>
          <input
            type="text"
            value={formData.panNo}
            onChange={(e) =>
              setFormData({ ...formData, panNo: e.target.value })
            }
            className={inputClass}
            placeholder="Enter PAN number"
          />
        </div>
        <div>
          <label className={labelClass}>Password {requiredStar}</label>
          <input
            type="password"
            value={formData.password}
            onChange={(e) =>
              setFormData({ ...formData, password: e.target.value })
            }
            className={inputClass}
            placeholder="Enter password"
          />
        </div>

        <div>
          <label className={labelClass}>Confirm Password {requiredStar}</label>
          <input
            type="password"
            value={formData.confirmPassword}
            onChange={(e) =>
              setFormData({ ...formData, confirmPassword: e.target.value })
            }
            className={inputClass}
            placeholder="Confirm password"
          />
        </div>
      </div>
    </div>
  );

  // ---------------- Step 3 ----------------
  const renderStep3 = () => {
    const prefixFields: { key: keyof typeof formData; label: string }[] = [
      { key: "purchasePrefix", label: "Purchase Prefix" },
      { key: "salesPrefix", label: "Sales Prefix" },
      { key: "quotationPrefix", label: "Quotation Prefix" },
      { key: "orderPrefix", label: "Order Prefix" },
      { key: "bookingPrefix", label: "Booking Prefix" },
      { key: "invoicePrefix", label: "Invoice Prefix" },
      { key: "docketPrefix", label: "Docket Prefix" },
      { key: "cashPaymentPrefix", label: "Cash Payment Prefix" },
      { key: "cashReceiptPrefix", label: "Cash Receipt Prefix" },
      { key: "bankPaymentPrefix", label: "Bank Payment Prefix" },
      { key: "bankReceiptPrefix", label: "Bank Receipt Prefix" },
      { key: "journalPrefix", label: "Journal Prefix" },
      { key: "vehicleSRPrefix", label: "Vehicle SR Prefix" },
      { key: "workshopPurchasePrefix", label: "WorkShop Purchase Prefix" },
      { key: "jobCardPrefix", label: "Job Card Prefix" },
      { key: "workshopInvoicePrefix", label: "Workshop Invoice Prefix" },
    ];

    return (
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
          Prefix Settings
        </h3>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {prefixFields.map(({ key, label }) => (
            <div key={key}>
              <label className={labelClass}>{label}</label>
              <input
                type="text"
                value={formData[key] as string}
                onChange={(e) =>
                  setFormData({ ...formData, [key]: e.target.value })
                }
                className={inputClass}
                placeholder={label}
              />
            </div>
          ))}
        </div>
      </div>
    );
  };

  const steps = [
    { step: 1, label: "Information" },
    { step: 2, label: "Registration" },
    { step: 3, label: "Prefix" },
  ];

  return (
    <div className="relative min-h-screen space-y-6 p-4 pb-28 text-gray-900 md:p-6 dark:text-gray-100">
      {/* Page Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-xl font-semibold text-gray-900 md:text-2xl dark:text-white">
           Company Register
          </h1>
        </div>

        <button
          onClick={handleBack}
          className="bg-primary-600 hover:bg-primary-700 flex cursor-pointer items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium text-white shadow-sm transition-colors"
        >
          <ArrowLeftIcon className="h-4 w-4" />
          Back
        </button>
      </div>

      {/* Step Indicator - Simple Progress Bar */}
      <div className="dark:bg-dark-800 dark:border-dark-700 rounded-xl border border-gray-200 bg-white px-6 py-6 shadow-sm">
        <div className="flex items-center justify-between">
          {steps.map(({ step, label }, idx) => (
            <React.Fragment key={step}>
              <div className="flex flex-col items-center">
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-full text-sm font-semibold transition-all ${
                    currentStep === step
                      ? "bg-primary-600 ring-primary-600/20 text-white ring-4"
                      : currentStep > step
                        ? "bg-primary-600 text-white"
                        : "bg-gray-200 text-gray-500 dark:bg-gray-700 dark:text-gray-400"
                  }`}
                >
                  {currentStep > step ? (
                    <CheckCircleIcon className="h-5 w-5" />
                  ) : (
                    step
                  )}
                </div>
                <span
                  className={`mt-2 text-xs font-medium ${
                    currentStep >= step
                      ? "text-primary-600 dark:text-primary-400"
                      : "text-gray-400 dark:text-gray-500"
                  }`}
                >
                  {label}
                </span>
              </div>
              {idx < steps.length - 1 && (
                <div className="mx-2 flex-1">
                  <div
                    className={`h-1.5 rounded-full transition-all ${
                      currentStep > step
                        ? "bg-primary-600"
                        : "bg-gray-200 dark:bg-gray-700"
                    }`}
                  />
                </div>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* Form Content */}
      <div className="dark:bg-dark-800 dark:border-dark-700 rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
        {currentStep === 1 && renderStep1()}
        {currentStep === 2 && renderStep2()}
        {currentStep === 3 && renderStep3()}

        {/* Navigation Buttons */}
        <div className="mt-6 flex justify-end gap-3 border-t border-gray-200 pt-4 dark:border-gray-700">
          {currentStep > 1 && (
            <button
              onClick={prevStep}
              className="cursor-pointer rounded-lg bg-gray-200 px-6 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-300 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600"
            >
              Back
            </button>
          )}
          {currentStep === 3 ? (
            <button
              onClick={handleSubmit}
              className="bg-primary-600 hover:bg-primary-700 cursor-pointer rounded-lg px-6 py-2 text-sm font-medium text-white transition"
            >
              Submit
            </button>
          ) : (
            <button
              onClick={nextStep}
              className="bg-primary-600 hover:bg-primary-700 cursor-pointer rounded-lg px-6 py-2 text-sm font-medium text-white transition"
            >
              Next
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
