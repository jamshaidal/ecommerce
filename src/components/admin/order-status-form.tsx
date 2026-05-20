"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { ORDER_STATUSES } from "@/lib/constants";
import { OrderRecord } from "@/types";

export function OrderStatusForm({ order }: { order: OrderRecord }) {
  const router = useRouter();
  const [value, setValue] = useState(order.status);

  async function updateStatus(nextValue: string) {
    setValue(nextValue as OrderRecord["status"]);
    await fetch(`/api/orders/${order._id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: nextValue }),
    });
    router.refresh();
  }

  return (
    <select className="input max-w-44" value={value} onChange={(event) => void updateStatus(event.target.value)}>
      {ORDER_STATUSES.map((status) => (
        <option key={status} value={status}>
          {status}
        </option>
      ))}
    </select>
  );
}
