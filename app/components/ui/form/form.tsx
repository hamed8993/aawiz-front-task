"use client";
import React from "react";
import { Input } from "../input/input";
import { Button } from "../button/button";
import { TextArea } from "../input/text-area";
import { useContactForm } from "./../../../hooks/use-contact-form";

export const Form: React.FC = () => {
  const { form, isSubmitting, onSubmit } = useContactForm();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = form;

  return (
    <div className="max-w-md mx-auto">
      <h1 className="text-2xl font-bold mb-6 text-center">Contact Form</h1>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <Input
          label="Name"
          {...register("name")}
          error={errors.name?.message}
          placeholder="Enter your name"
        />

        <Input
          label="Email"
          type="email"
          {...register("email")}
          error={errors.email?.message}
          placeholder="Enter your email"
        />

        <TextArea
          label="Message"
          {...register("message")}
          error={errors.message?.message}
          placeholder="Enter your message"
          rows={4}
        />

        <Button
          type="submit"
          loading={isSubmitting}
          className="w-full"
          disabled={isSubmitting}
        >
          {isSubmitting ? "Submitting..." : "Submit Form"}
        </Button>
      </form>
    </div>
  );
};
