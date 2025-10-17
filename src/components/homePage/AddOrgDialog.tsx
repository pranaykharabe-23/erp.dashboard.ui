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
  CreateOrgForm
} from "@/types/organizationTypes";

import {
  validateEmail,
  validatePhoneNumber
} from "@/utils/dataValidator";
import { Loader2, Plus, User } from "lucide-react";
import React, { useState } from "react";
import { toast } from "sonner";

// Validation errors interface
interface ValidationErrors {
  [key: string]: string;
}

// Initial form data
const initialFormData: CreateOrgForm = {
  orgName: "",
  domain: "",
  ownerName: "",
  ownerEmail: "",
  ownerMobileNumber: "",
  role: "OWNER"
};

const AddOrgDialog = ({ isUpdate = false }: { isUpdate?: boolean }) => {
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
  //         orgName: clientData.name || "",
  //         ownerEmail: clientData.email || "",
  //         clientWhatsAppNumber: clientData.whatsAppNumber || "",
  //         ownerMobileNumber: clientData.mobileNumber || "",
  //         domain: clientData.domain || "",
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
    // if(name === "ownerMobileNumber" && validatePhoneNumber(value) === false) {
    //   return;
    // }
    setFormData((prev) => ({ ...prev, [name]: value }));

    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  // generic selector
  // const handleSelectChange = (field: string, value: string) => {
  //   setFormData((prev) => ({ ...prev, [field]: value }));
  //   // Clear error for this field
  //   if (errors[field]) {
  //     setErrors((prev) => ({ ...prev, [field]: "" }));
  //   }
  // };

  // Validation functions
  // Comprehensive form validation
  const validateForm = (): boolean => {
    const newErrors: ValidationErrors = {};

    // Required field validation
    if (!formData.orgName.trim()) {
      newErrors.orgName = "Organization name is required";
    } else if (formData.orgName.trim().length < 2) {
      newErrors.orgName = "Organization name must be at least 2 characters";
    }

    if (formData.ownerEmail.trim()) {
      if (!validateEmail(formData.ownerEmail)) {
        newErrors.ownerEmail = "Please enter a valid email address";
      }
    }

    // if (!formData.clientWhatsAppNumber.trim()) {
    //   newErrors.clientWhatsAppNumber = "WhatsApp number is required";
    // } else if (!validatePhoneNumber(formData.clientWhatsAppNumber)) {
    //   newErrors.clientWhatsAppNumber = "Please enter a valid WhatsApp number";
    // }

    if (formData.ownerMobileNumber && formData.ownerMobileNumber.trim()) {
      if (!validatePhoneNumber(formData.ownerMobileNumber)) {
        newErrors.ownerMobileNumber = "Please enter a valid mobile number";
      }
    }

    if (formData.domain) {
      if ((/^(https?:\/\/)?(www\.)?[a-zA-Z0-9-]+(\.[a-zA-Z0-9-]+)+([\\/\w \\.-]*)*\/?$/).test(formData.domain)) {
        newErrors.domain = "Domain is not a valid URL";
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
      // const addressFields = {
      //   country: formData.country?.trim(),
      //   state: formData.state?.trim(),
      //   city: formData.city?.trim(),
      //   addressLine1: formData.addressLine1?.trim(),
      //   addressLine2: formData.addressLine2?.trim(),
      //   pincode: formData.pincode?.trim(),
      // };

      // Remove empty address fields
      // const filteredAddress = Object.fromEntries(
      //   Object.entries(addressFields).filter(
      //     ([, value]) => value && value.length > 0
      //   )
      // );

      // Construct final payload
      // const payload: CreateOrgPayload = {
      //   name: formData.orgName.trim(),
      //   email: formData.ownerEmail.trim(),
      //   whatsAppNumber: formData.clientWhatsAppNumber.trim(),
      //   mobileNumber: formData.ownerMobileNumber.trim(),
      //   domain: formData.domain.trim(),
      //   ...(Object.keys(filteredAddress).length > 0 && {
      //     address: filteredAddress,
      //   }),
      // };

      setFormData(initialFormData);
      setOpen(false);
    } catch (error: unknown) {
      if(error instanceof Error){
        toast.error(error.message);
      } else {
        console.log(error);
      }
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
        className="min-w-[10vw] max-h-[95vh] overflow-y-auto"
        showCloseButton={false}
      >
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-xl pb-2 border-b border-gray-200">
            <User className="w-5 h-5" />
            {isUpdate ? "Update Organization" : "New Organization"}
          </DialogTitle>
        </DialogHeader>

        {/* {submitStatus === "success" && (
          <Alert className="border-green-200 bg-green-50">
            <CheckCircle className="h-4 w-4 text-green-600" />
            <AlertDescription className="text-green-800">
              Organization added successfully! The dialog will close automatically.
            </AlertDescription>
          </Alert>
        )} */}

        {error && (
          <Alert className="border-red-200 bg-red-50">
            <AlertDescription className="text-red-800">
              Failed to {isUpdate ? "add" : "update"} Organization. Please try again.
            </AlertDescription>
          </Alert>
        )}

        <div className="space-y-8">
          {/* Organization Information Section */}
          <div className="space-y-4">
            {/* <h3 className="text-lg font-semibold text-foreground border-b border-gray-200 pb-2">
              Organization Information
            </h3> */}

            {/* Main grid container - 1 column on mobile, 3 on tablet, 4 on desktop, 6 on xl */}
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-6">
              {/* Organization Name - Full width on all screens */}
              <div className="md:col-span-2 lg:col-span-2 xl:col-span-3">
                <Label htmlFor="orgName" className="text-sm font-medium">
                  Organization Name *
                </Label>
                <Input
                  id="orgName"
                  name="orgName"
                  type="text"
                  value={formData.orgName}
                  onChange={handleInputChange}
                  placeholder="Enter Organization name"
                  className={`mt-1 ${
                    errors.orgName ? "border-red-500" : ""
                  }`}
                />
                {errors.orgName && (
                  <span className="text-red-500 text-sm mt-1 block">
                    {errors.orgName}
                  </span>
                )}
              </div>
              {/* Domain - Spans 2 cols on xl, 1 on lg, 1 on md */}
              <div className="md:col-span-2 lg:col-span-2 xl:col-span-3">
                <Label htmlFor="domain" className="text-sm font-medium">
                  Domain
                </Label>
                <Input
                  id="domain"
                  name="domain"
                  type="text"
                  value={formData.domain}
                  onChange={handleInputChange}
                  placeholder="Enter Domain"
                  className={`mt-1 ${errors.domain ? "border-red-500" : ""}`}
                />
                {errors.domain && (
                  <span className="text-red-500 text-sm mt-1 block">
                    {errors.domain}
                  </span>
                )}
              </div>
              {/* Owner Name - Full width on all screens */}
              <div className="md:col-span-3 lg:col-span-4 xl:col-span-6">
                <Label htmlFor="orgName" className="text-sm font-medium">
                  Owner Name *
                </Label>
                <Input
                  id="ownerName"
                  name="ownerName"
                  type="text"
                  value={formData.ownerName}
                  onChange={handleInputChange}
                  placeholder="Enter Owner name"
                  className={`mt-1 ${
                    errors.ownerName ? "border-red-500" : ""
                  }`}
                />
                {errors.ownerName && (
                  <span className="text-red-500 text-sm mt-1 block">
                    {errors.ownerName}
                  </span>
                )}
              </div>

              {/* Organization Email - Spans 4 cols on xl, 3 on lg, 2 on md */}
              <div className="md:col-span-2 lg:col-span-2 xl:col-span-3">
                <Label htmlFor="ownerEmail" className="text-sm font-medium">
                  Owner Email
                </Label>
                <Input
                  id="ownerEmail"
                  name="ownerEmail"
                  type="email"
                  value={formData.ownerEmail}
                  onChange={handleInputChange}
                  placeholder="Enter client email address"
                  className={`mt-1 ${
                    errors.ownerEmail ? "border-red-500" : ""
                  }`}
                />
                {errors.ownerEmail && (
                  <span className="text-red-500 text-sm mt-1 block">
                    {errors.ownerEmail}
                  </span>
                )}
              </div>

              {/* Mobile Number - Even spacing */}
              <div className="md:col-span-2 lg:col-span-2 xl:col-span-3">
                <Label
                  htmlFor="ownerMobileNumber"
                  className="text-sm font-medium"
                >
                  Mobile Number
                </Label>

                <Input
                  id="ownerMobileNumber"
                  name="ownerMobileNumber"
                  type="tel"
                  value={formData.ownerMobileNumber}
                  onChange={handleInputChange}
                  placeholder="Enter mobile number"
                  className={`mt-1 ${
                    errors.ownerMobileNumber ? "border-red-500" : ""
                  }`}
                />
                {errors.ownerMobileNumber && (
                  <span className="text-red-500 text-sm mt-1 block">
                    {errors.ownerMobileNumber}
                  </span>
                )}
              </div>
            </div>
          </div>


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

export default AddOrgDialog;
