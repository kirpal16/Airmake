"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { Trash2 } from "lucide-react";
import { adminDeleteProduct } from "@/app/actions/admin";
import ConfirmModal from "@/components/ui/ConfirmModal";
import IconButton from "@/components/ui/IconButton";

export default function DeleteProductButton({ id, name }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [pending, startTransition] = useTransition();

  return (
    <>
      <IconButton
        icon={Trash2}
        label="Delete product"
        variant="danger"
        size="sm"
        disabled={pending}
        onClick={() => setOpen(true)}
      />
      <ConfirmModal
        open={open}
        title="Delete product?"
        description={
          name
            ? `Delete “${name}” and related storage files? This cannot be undone.`
            : "Delete this product and related storage files? This cannot be undone."
        }
        confirmLabel="Delete"
        loading={pending}
        onCancel={() => setOpen(false)}
        onConfirm={() => {
          startTransition(async () => {
            await adminDeleteProduct(id);
            setOpen(false);
            router.refresh();
          });
        }}
      />
    </>
  );
}
