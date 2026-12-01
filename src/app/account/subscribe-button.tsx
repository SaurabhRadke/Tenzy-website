"use client";

import { useActionState } from "react";
import { LuArrowRight } from "react-icons/lu";

import { FormMessage, SubmitButton } from "@/components/form-parts";

import { startSubscription, type AccountActionState } from "./actions";

export function SubscribeButton({ priceRupees }: { priceRupees: number }) {
  const [state, action] = useActionState<AccountActionState, FormData>(startSubscription, {});
  return (
    <form action={action} className="form-stack">
      <SubmitButton pendingText="Opening payment…" className="btn btn-accent btn-block btn-lg">
        Get Tenzy Cloud · ₹{priceRupees}/month <LuArrowRight aria-hidden />
      </SubmitButton>
      <FormMessage error={state.error} info={state.info} />
    </form>
  );
}
