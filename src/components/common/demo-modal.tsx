"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { CheckCircle2, ChevronDown, Sparkles } from "lucide-react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input, Textarea } from "@/components/ui/input";
import { useUiStore } from "@/stores/ui-store";
import useDictionaries from "@/hooks/useDictionaries";

const demoSchema = z.object({
  fullName: z.string().min(2, "Vui lòng nhập họ và tên"),
  phone: z.string().min(8, "Vui lòng nhập số điện thoại hợp lệ"),
  email: z.string().email("Vui lòng nhập email hợp lệ"),
  company: z.string().min(2, "Vui lòng nhập tên công ty / thương hiệu"),
  businessType: z.string().min(1),
  jobTitle: z.string().min(1),
  notes: z.string().optional(),
});

type DemoFormValues = z.infer<typeof demoSchema>;

export function DemoModal() {
  const { isDemoModalOpen, closeDemoModal, demoModalSource } = useUiStore();
  const { lang, t } = useDictionaries();
  const isVi = lang === "vi";
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<DemoFormValues>({
    resolver: zodResolver(demoSchema),
    defaultValues: {
      fullName: "",
      phone: "",
      email: "",
      company: "",
      businessType: "single-location",
      jobTitle: "owner-ceo",
      notes: "",
    },
  });

  const onSubmit = async (values: DemoFormValues) => {
    try {
      const res = await fetch("/api/demo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, source: demoModalSource }),
      });

      if (!res.ok) throw new Error("Failed to submit");

      setSubmitted(true);
      toast.success(t.form_success_title, { description: t.form_success_desc });
    } catch {
      toast.error(isVi ? "Có lỗi xảy ra, vui lòng thử lại." : "Something went wrong. Please try again.");
    }
  };

  const handleOpenChange = (open: boolean) => {
    if (!open) {
      closeDemoModal();
      setTimeout(() => {
        setSubmitted(false);
        reset();
      }, 200);
    }
  };

  return (
    <Dialog open={isDemoModalOpen} onOpenChange={handleOpenChange}>
      <DialogContent>
        {submitted ? (
          <div className="py-6 text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#EEF6E8] text-[#3F7A1C]">
              <CheckCircle2 className="h-8 w-8" />
            </div>
            <h3 className="text-xl font-bold text-[#151417]">{t.form_success_title}</h3>
            <p className="mt-2 text-sm text-[#6E6D75]">{t.form_success_desc}</p>
            <Button className="mt-6 w-full" onClick={() => handleOpenChange(false)}>
              {isVi ? "Quay lại trang" : "Back to Site"}
            </Button>
          </div>
        ) : (
          <>
            <DialogHeader>
              <DialogTitle>{t.demo_modal_title}</DialogTitle>
              {/* <DialogDescription>{t.demo_modal_subtitle}</DialogDescription> */}
            </DialogHeader>

            <form onSubmit={handleSubmit(onSubmit)} className="mt-4 space-y-3.5">
              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-c-dark">{t.form_name} *</label>
                  <Input placeholder={isVi ? "Nguyễn Minh Anh" : "Alex Chen"} {...register("fullName")} />
                  {errors.fullName && (
                    <p className="mt-1 text-xs text-c-error">{errors.fullName.message}</p>
                  )}
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-c-dark">
                    {isVi ? "Số điện thoại" : "Phone number"} *
                  </label>
                  <Input
                    type="tel"
                    placeholder={isVi ? "0901 234 567" : "+84 901 234 567"}
                    {...register("phone")}
                  />
                  {errors.phone && (
                    <p className="mt-1 text-xs text-c-error">{errors.phone.message}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-c-dark">{t.form_email} *</label>
                  <Input type="email" placeholder="name@brand.vn" {...register("email")} />
                  {errors.email && (
                    <p className="mt-1 text-xs text-c-error">{errors.email.message}</p>
                  )}
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-c-dark">
                    {isVi ? "Chức danh" : "Job Title"}
                  </label>
                  <div className="relative">
                    <select
                      {...register("jobTitle")}
                      className="flex h-11 w-full appearance-none rounded-[8px] border border-[#D9D9DD] bg-white pl-3.5 pr-10 text-sm text-[#151417] focus:border-[#151417] focus:outline-none"
                    >
                      <option value="owner-ceo">{isVi ? "Chủ quán / Founder / CEO" : "Owner / Founder / CEO"}</option>
                      <option value="operations">{isVi ? "Giám đốc vận hành (COO / Ops)" : "VP / Head of Operations"}</option>
                      <option value="marketing">{isVi ? "Giám đốc Marketing / Tăng trưởng" : "Marketing / Growth Lead"}</option>
                      <option value="it-digital">{isVi ? "Công nghệ / Chuyển đổi số (IT)" : "IT / Digital Transformation"}</option>
                      <option value="store-manager">{isVi ? "Quản lý cửa hàng / Khu vực" : "Store / Area Manager"}</option>
                      <option value="franchise">{isVi ? "Quản lý nhượng quyền / Chuỗi" : "Franchise / Expansion Manager"}</option>
                      <option value="other">{isVi ? "Khác" : "Other"}</option>
                    </select>
                    <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6E6D75]" />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-c-dark">{t.form_company} *</label>
                  <Input placeholder={isVi ? "VD: Chuỗi F&B ABC" : "UrbanBite Group"} {...register("company")} />
                  {errors.company && (
                    <p className="mt-1 text-xs text-c-error">{errors.company.message}</p>
                  )}
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-c-dark">{t.form_business_type}</label>
                  <div className="relative">
                    <select
                      {...register("businessType")}
                      className="flex h-11 w-full appearance-none rounded-[8px] border border-[#D9D9DD] bg-white pl-3.5 pr-10 text-sm text-[#151417] focus:border-[#151417] focus:outline-none"
                    >
                      <option value="single-location">{isVi ? "Cửa hàng đơn lẻ" : "Single location"}</option>
                      <option value="enterprise">{isVi ? "Cho Chuỗi cửa hàng" : "For Enterprise"}</option>
                      <option value="franchises">{isVi ? "Cho Chuỗi nhượng quyền" : "For Franchises"}</option>
                    </select>
                    <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6E6D75]" />
                  </div>
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-c-dark">{t.form_notes}</label>
                <Textarea
                  placeholder={
                    isVi
                      ? "VD: Website đặt hàng, Zalo Mini App, App di động, giao hàng theo Zone, tích hợp POS..."
                      : "e.g. Branded website, Zalo Mini App, mobile app, zone routing, POS sync..."
                  }
                  {...register("notes")}
                />
              </div>

              <Button type="submit" className="w-full" size="lg" disabled={isSubmitting}>
                {isSubmitting ? t.form_submitting : t.form_submit}
              </Button>
            </form>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
