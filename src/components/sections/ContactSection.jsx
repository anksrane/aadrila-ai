import { useForm } from "react-hook-form";
import { InputField, Button } from "../index";
import { useState } from "react";

export default function ContactSection() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    watch,
    reset,
  } = useForm();

  const [isSubmitted, setIsSubmitted] = useState(false);

  const onSubmit = async(data) => {
    console.log("Form Data:", data);

    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsSubmitted(true);
    reset();
  };

  const messageLength = watch("message")?.length || 0;

  return (
    <section className="w-full bg-white py-10 px-4 py-8">
      <div className="mx-auto grid md:grid-cols-2 gap-8">
        
        {/* LEFT SIDE */}
        <div className="space-y-6">
          <div>
            <h2 className="text-3xl font-bold border-b-4 border-blue-500 inline-block pb-2">
              Contact Us
            </h2>
            <p className="mt-4 text-gray-600">
              Lorem Ipsum is simply dummy text of the printing and typesetting
              industry. Lorem Ipsum has been the industry's standard dummy text.
            </p>
          </div>

          <div className="space-y-4 text-sm text-gray-700">
            <div>
              <p className="font-semibold">📍 U.S. Office</p>
              <p>
                Lorem Ipsum Technologies Inc. <br />
                1234 Dummy Street, Printing City, Typeset County 19001
              </p>
            </div>

            <div>
              <p className="font-semibold">📍 India Office</p>
              <p>
                Lorem Ipsum Pvt. Ltd. <br />
                56 Placeholder Road, Sample Nagar, Mumbai 400001
              </p>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE FORM */}
        <div className="bg-white shadow-lg rounded-2xl border border-[#ededed] px-4 md:px-8 py-10 md:py-20">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            
            {/* Row 1 */}
            <div className="grid md:grid-cols-2 gap-4">
              <InputField
                label="Full Name"
                register={register("fullName", {
                  required: "Full name is required",
                  pattern: {
                    value: /^[A-Za-z\s]+$/,
                    message: "Only characters allowed",
                  },  
                  setValueAs: (value) => value.trim(),                
                })}
                error={errors.fullName}
                onInput={(e) => {
                  e.target.value = e.target.value.replace(/[^A-Za-z\s]/g, "");
                }}                
              />

              <InputField
                label="Email"
                type="email"
                register={register("email", {
                  required: "Email is required",
                  pattern: {
                    value: /^\S+@\S+$/i,
                    message: "Invalid email",
                  },
                })}
                error={errors.email}
              />
            </div>

            {/* Row 2 */}
            <div className="grid md:grid-cols-2 gap-4">
              <InputField
                label="Mobile Number"
                register={register("phone", {
                  required: "Mobile number is required",
                  pattern: {
                    value: /^[0-9]{10}$/,
                    message: "Mobile number must be 10 digits",
                  },
                  minLength: {
                    value: 10,
                    message: "Must be at least 10 digits",
                  },   
                  maxLength:{
                    value: 10,
                    message: "Cannot exceed 10 digits",
                  },
                  setValueAs: (value) => value.trim(),                              
                })}
                error={errors.phone}
                onChange={(e) => {
                  e.target.value = e.target.value.replace(/\D/g, "").slice(0, 10);
                }}             
              />

              <InputField
                label="Company Name"
                register={register("company", {
                  required: "Company Name is Required",
                })}
                error={errors.company}
              />
            </div>

            {/* Inquiry Type */}
            <InputField
              label="Inquiry Type"
              register={register("inquiry", {
                required: "Inquiry type is Mandatory",
              })}
              error={errors.inquiry}
            />


            {/* Message */}
            <div>
              <textarea
                rows="4"
                placeholder="Message"
                maxLength={500}
                className={`resize-none w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 ${
                  errors.message
                    ? "border-red-500 focus:ring-red-400"
                    : "focus:ring-primary"
                }`}
                {...register("message", {
                  required: "Message is mandatory",
                  maxLength: {
                    value: 500,
                    message: "Maximum 500 characters allowed",
                  },
                  setValueAs: (value) => value.trim(),
                })}
              />
              
              <div className="flex justify-between mt-1">
                {errors.message ? (
                  <p className="text-red-700 font-semibold font-manrope text-xs mt-1 px-1">
                    {errors.message.message}
                  </p>
                ) : (
                  <span />
                )}

                <p className="text-xs text-gray-400">
                  {messageLength}/500
                </p>
              </div>
            </div>

            {/* Button */}
            <Button type="submit" 
              disabled={isSubmitting || isSubmitted}
              className="w-full font-semibold">
                {isSubmitting 
                ? "Submitting..."
                : isSubmitted
                ? "Submitted ✓"
                : "Send Inquiry"}
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
}