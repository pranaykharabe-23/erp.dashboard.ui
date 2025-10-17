import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
// import { useAppDispatch, useAppSelector } from "@/redux/store";
// import {
//   addClientThunk,
//   getClientById,
//   updateClientThunk,
// } from "@/redux/thunks/clientThunk";

import type {
  CreateOrgForm,
  CreateOrgPayload,
} from "@/types/organizationTypes";

import {
  validateEmail,
  validatePhoneNumber,
  validatePincode,
} from "@/utils/dataValidator";
import { Loader2, Plus, User } from "lucide-react";
import React, { useState } from "react";
import AddressForm from "../ui/AddressForm";

// Validation errors interface
interface ValidationErrors {
  [key: string]: string;
}

// Initial form data
const initialFormData: CreateOrgForm = {
  clientName: "",
  clientEmail: "",
  clientWhatsAppNumber: "",
  clientMobileNumber: "",
  apiKey: "",
  country: "",
  state: "",
  city: "",
  addressLine1: "",
  addressLine2: "",
  pincode: "",
};

const AddOrgDailog = ({ isUpdate = false }: { isUpdate?: boolean }) => {
  //   const dispatch = useAppDispatch();
  //   const { loading, error } = useAppSelector(
  //     (state) => state.client.addUpdateClient
  //   );
  const loading = false;
  const error = "";
  const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState<CreateOrgForm>(initialFormData);
  const [errors, setErrors] = useState<ValidationErrors>({});

  //   useEffect(() => {
  //     if (isUpdate && clientData) {
  //       setFormData({
  //         clientName: clientData.name || "",
  //         clientEmail: clientData.email || "",
  //         clientWhatsAppNumber: clientData.whatsAppNumber || "",
  //         clientMobileNumber: clientData.mobileNumber || "",
  //         apiKey: clientData.apiKey || "",
  //         country: clientData.address?.country || "",
  //         state: clientData.address?.state || "",
  //         city: clientData.address?.city || "",
  //         addressLine1: clientData.address?.addressLine1 || "",
  //         addressLine2: clientData.address?.addressLine2 || "",
  //         pincode: clientData.address?.pincode || "",
  //       });
  //     }
  //   }, [isUpdate, clientData]);

  // Handle input changes
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    // setFormData((prev) => ({ ...prev, [name]: value }));

    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  // Handle select changes from AddressForm
  const handleSelectChange = (field: string, value: string) => {
    // setFormData((prev) => ({ ...prev, [field]: value }));

    // Clear error for this field
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }));
    }
  };

  // Validation functions

  // Comprehensive form validation
  const validateForm = (): boolean => {
    const newErrors: ValidationErrors = {};

    // Required field validation
    if (!formData.clientName.trim()) {
      newErrors.clientName = "Client name is required";
    } else if (formData.clientName.trim().length < 2) {
      newErrors.clientName = "Client name must be at least 2 characters";
    }

    if (formData.clientEmail.trim()) {
      if (!validateEmail(formData.clientEmail)) {
        newErrors.clientEmail = "Please enter a valid email address";
      }
    }

    if (!formData.clientWhatsAppNumber.trim()) {
      newErrors.clientWhatsAppNumber = "WhatsApp number is required";
    } else if (!validatePhoneNumber(formData.clientWhatsAppNumber)) {
      newErrors.clientWhatsAppNumber = "Please enter a valid WhatsApp number";
    }

    if (formData.clientMobileNumber.trim()) {
      if (!validatePhoneNumber(formData.clientMobileNumber)) {
        newErrors.clientMobileNumber = "Please enter a valid mobile number";
      }
    }

    if (formData.apiKey.trim()) {
      if (formData.apiKey.trim().length < 10) {
        newErrors.apiKey = "API key must be at least 10 characters";
      }
    }

    if (formData.pincode.trim()) {
      if (!validatePincode(formData.pincode)) {
        newErrors.pincode = "Please enter a valid pincode (5-10 digits)";
      }
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle form submission
  const handleSubmit = async () => {
    if (!validateForm()) return;

    try {
      // Build address object only if at least one address field has value
      const addressFields = {
        country: formData.country?.trim(),
        state: formData.state?.trim(),
        city: formData.city?.trim(),
        addressLine1: formData.addressLine1?.trim(),
        addressLine2: formData.addressLine2?.trim(),
        pincode: formData.pincode?.trim(),
      };

      // Remove empty address fields
      const filteredAddress = Object.fromEntries(
        Object.entries(addressFields).filter(
          ([, value]) => value && value.length > 0
        )
      );

      // Construct final payload
      const payload: CreateOrgPayload = {
        name: formData.clientName.trim(),
        email: formData.clientEmail.trim(),
        whatsAppNumber: formData.clientWhatsAppNumber.trim(),
        mobileNumber: formData.clientMobileNumber.trim(),
        apiKey: formData.apiKey.trim(),
        ...(Object.keys(filteredAddress).length > 0 && {
          address: filteredAddress,
        }),
        // clientType: ClientType.FIXED,
      };
      let response;

      setFormData(initialFormData);
      setOpen(false);
    } catch (error: any) {
      //   toast.error(error);
    }
  };

  // Reset form and close dialog
  const handleClose = () => {
    setFormData(initialFormData);
    setErrors({});
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant={"outline"}>
          <div className="flex items-center gap-2">
            <Plus />
            <span className="hidden sm:inline ">New Org</span>
          </div>
        </Button>
      </DialogTrigger>

      <DialogContent
        className="min-w-[60vw] max-h-[95vh] overflow-y-auto"
        showCloseButton={false}
      >
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-xl">
            <User className="w-5 h-5" />
            {isUpdate ? "Update Client" : "New Client"}
          </DialogTitle>
        </DialogHeader>

        {/* {submitStatus === "success" && (
          <Alert className="border-green-200 bg-green-50">
            <CheckCircle className="h-4 w-4 text-green-600" />
            <AlertDescription className="text-green-800">
              Client added successfully! The dialog will close automatically.
            </AlertDescription>
          </Alert>
        )} */}

        {error && (
          <Alert className="border-red-200 bg-red-50">
            <AlertDescription className="text-red-800">
              Failed to {isUpdate ? "add" : "update"} client. Please try again.
            </AlertDescription>
          </Alert>
        )}

        <div className="space-y-8">
          {/* Client Information Section */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-foreground border-b border-gray-200 pb-2">
              Client Information
            </h3>

            {/* Main grid container - 1 column on mobile, 3 on tablet, 4 on desktop, 6 on xl */}
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-6">
              {/* Client Name - Full width on all screens */}
              <div className="md:col-span-3 lg:col-span-4 xl:col-span-6">
                <Label htmlFor="clientName" className="text-sm font-medium">
                  Client Name *
                </Label>
                <Input
                  id="clientName"
                  name="clientName"
                  type="text"
                  value={formData.clientName}
                  onChange={handleInputChange}
                  placeholder="Enter client name"
                  className={`mt-1 ${
                    errors.clientName ? "border-red-500" : ""
                  }`}
                />
                {errors.clientName && (
                  <span className="text-red-500 text-sm mt-1 block">
                    {errors.clientName}
                  </span>
                )}
              </div>

              {/* Client Email - Spans 4 cols on xl, 3 on lg, 2 on md */}
              <div className="md:col-span-2 lg:col-span-3 xl:col-span-4">
                <Label htmlFor="clientEmail" className="text-sm font-medium">
                  Client Email
                </Label>
                <Input
                  id="clientEmail"
                  name="clientEmail"
                  type="email"
                  value={formData.clientEmail}
                  onChange={handleInputChange}
                  placeholder="Enter client email address"
                  className={`mt-1 ${
                    errors.clientEmail ? "border-red-500" : ""
                  }`}
                />
                {errors.clientEmail && (
                  <span className="text-red-500 text-sm mt-1 block">
                    {errors.clientEmail}
                  </span>
                )}
              </div>

              {/* API Key - Spans 2 cols on xl, 1 on lg, 1 on md */}
              <div className="md:col-span-1 lg:col-span-1 xl:col-span-2">
                <Label htmlFor="apiKey" className="text-sm font-medium">
                  API Key
                </Label>
                <Input
                  id="apiKey"
                  name="apiKey"
                  type="text"
                  value={formData.apiKey}
                  onChange={handleInputChange}
                  placeholder="Enter API key"
                  className={`mt-1 ${errors.apiKey ? "border-red-500" : ""}`}
                />
                {errors.apiKey && (
                  <span className="text-red-500 text-sm mt-1 block">
                    {errors.apiKey}
                  </span>
                )}
              </div>

              {/* WhatsApp Number - Even spacing */}
              <div className="md:col-span-1 lg:col-span-2 xl:col-span-3">
                <Label
                  htmlFor="clientWhatsAppNumber"
                  className="text-sm font-medium"
                >
                  WhatsApp Number *
                </Label>
                <Input
                  id="clientWhatsAppNumber"
                  name="clientWhatsAppNumber"
                  type="tel"
                  value={formData.clientWhatsAppNumber}
                  onChange={handleInputChange}
                  placeholder="Enter WhatsApp number"
                  className={`mt-1 ${
                    errors.clientWhatsAppNumber ? "border-red-500" : ""
                  }`}
                />
                {errors.clientWhatsAppNumber && (
                  <span className="text-red-500 text-sm mt-1 block">
                    {errors.clientWhatsAppNumber}
                  </span>
                )}
              </div>

              {/* Mobile Number - Even spacing */}
              <div className="md:col-span-2 lg:col-span-2 xl:col-span-3">
                <Label
                  htmlFor="clientMobileNumber"
                  className="text-sm font-medium"
                >
                  Mobile Number
                  <span className="text-[10px] text-gray-500 block">
                    (non WhatsApp number)
                  </span>
                </Label>

                <Input
                  id="clientMobileNumber"
                  name="clientMobileNumber"
                  type="tel"
                  value={formData.clientMobileNumber}
                  onChange={handleInputChange}
                  placeholder="Enter mobile number"
                  className={`mt-1 ${
                    errors.clientMobileNumber ? "border-red-500" : ""
                  }`}
                />
                {errors.clientMobileNumber && (
                  <span className="text-red-500 text-sm mt-1 block">
                    {errors.clientMobileNumber}
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Client Address Section */}
          <AddressForm
            title="Client Address"
            namePrefix=""
            addressData={{
              country: formData.country,
              state: formData.state,
              city: formData.city,
              pincode: formData.pincode,
              addressLine1: formData.addressLine1,
              addressLine2: formData.addressLine2,
            }}
            errors={{
              country: errors.country,
              state: errors.state,
              city: errors.city,
              pincode: errors.pincode,
              addressLine1: errors.addressLine1,
              addressLine2: errors.addressLine2,
            }}
            onChange={handleInputChange}
            onSelectChange={handleSelectChange}
          />

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 pt-6 border-t border-gray-200 justify-end">
            <Button
              type="button"
              variant="outline"
              onClick={handleClose}
              disabled={loading}
              className="flex-1 sm:flex-initial sm:px-8"
            >
              Cancel
            </Button>
            <Button
              type="button"
              disabled={loading}
              onClick={handleSubmit}
              className="flex-1 sm:flex-initial sm:px-8 "
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  {isUpdate ? "Updating Client..." : "Adding Client..."}
                </>
              ) : isUpdate ? (
                "Update Client"
              ) : (
                "Add Client"
              )}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default AddOrgDailog;
