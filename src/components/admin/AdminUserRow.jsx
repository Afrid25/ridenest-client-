"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import ConfirmDialog from "@/components/shared/ConfirmDialog";
import FilterSelect from "@/components/shared/FilterSelect";
import StatusBadge from "@/components/shared/StatusBadge";
import { useAuth } from "@/context/AuthContext";
import { api } from "@/lib/api";

// Server "admin" role set korte dey na, tai Admin shudhu tokhon dekhai jokhon user ager theke admin
const baseRoleOptions = [
  { value: "customer", label: "Customer" },
  { value: "owner", label: "Owner" },
];
const adminRoleOption = { value: "admin", label: "Admin" };

// Ekta user er row. Role bodlano ar block/unblock, duto-i confirm dialog diye
export default function AdminUserRow({ user, onChanged }) {
  const { user: currentUser } = useAuth();
  const [pendingAction, setPendingAction] = useState(null);
  const [isWorking, setIsWorking] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  // Nijer row te kono action nai, tahole last admin nijeke lock korte parbe na
  const isOwnRow = currentUser?.id === user.id;
  const roleOptions = user.role === "admin" ? [...baseRoleOptions, adminRoleOption] : baseRoleOptions;
  const nextStatus = user.status === "blocked" ? "active" : "blocked";

  const startRoleChange = (role) => {
    if (role !== user.role) setPendingAction({ path: "role", body: { role } });
  };
  const startStatusChange = () => setPendingAction({ path: "status", body: { status: nextStatus } });

  const closeDialog = () => {
    setPendingAction(null);
    setErrorMessage("");
  };

  const confirmAction = async () => {
    setIsWorking(true);
    setErrorMessage("");
    try {
      await api(`/admin/users/${user.id}/${pendingAction.path}`, { method: "PATCH", body: pendingAction.body });
      closeDialog();
      onChanged();
    } catch (error) {
      // 409 hole (jemon owner er gari ache) server er message dialog e dekhai
      setErrorMessage(error.message);
    } finally {
      setIsWorking(false);
    }
  };

  const isRoleAction = pendingAction?.path === "role";
  const dialogTitle = isRoleAction ? `Change role to ${pendingAction.body.role}?` : `${nextStatus === "blocked" ? "Block" : "Unblock"} this user?`;
  const dialogText = isRoleAction
    ? `${user.name} will get ${pendingAction.body.role} access on their next request.`
    : nextStatus === "blocked"
      ? `${user.name} will be signed out on their next request. An owner's published vehicles become hidden.`
      : `${user.name} can sign in again. Hidden vehicles stay hidden until the owner publishes them.`;

  return (
    <li className="rounded-xl border bg-card p-3">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="font-semibold">{user.name}</p>
          <p className="break-all text-sm text-muted-foreground">{user.email}</p>
        </div>
        <StatusBadge status={user.status} label={user.status === "blocked" ? "Blocked" : "Active"} />
      </div>

      <div className="mt-3 flex flex-wrap items-end gap-3">
        <div className="w-40">
          <FilterSelect
            id={`role-${user.id}`}
            label="Role"
            value={user.role}
            options={roleOptions}
            onChange={startRoleChange}
            disabled={isOwnRow}
          />
        </div>
        <Button type="button" variant="outline" size="lg" className="h-10" disabled={isOwnRow} onClick={startStatusChange}>
          {user.status === "blocked" ? "Unblock" : "Block"}
        </Button>
      </div>
      {isOwnRow && <p className="mt-2 text-xs text-muted-foreground">You cannot change your own role or block yourself.</p>}

      <ConfirmDialog
        isOpen={pendingAction !== null}
        title={dialogTitle}
        description={dialogText}
        confirmLabel="Confirm"
        workingLabel="Saving..."
        isWorking={isWorking}
        errorMessage={errorMessage}
        onConfirm={confirmAction}
        onClose={closeDialog}
      />
    </li>
  );
}
