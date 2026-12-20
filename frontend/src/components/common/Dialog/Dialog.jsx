import { useDialog } from "../../../contexts/DialogContext.jsx";
import { useEffect } from "react";
import "./Dialog.css"

/**
 * @typedef {Omit<import("react").DialogHTMLAttributes<HTMLDialogElement>, "open"> & {
 *   dialogKey: string,
 *   defaultOpened?: boolean
 * }} DialogProps
 */

/** @param {DialogProps} props */
export default function Dialog({
  children,
  dialogKey,
  defaultOpened = false,
  ...dialogProps
}) {
  const { addDialogRef, deleteDialogRef } = useDialog();

  useEffect(() => {
    return () => deleteDialogRef(dialogKey);
  }, [dialogKey]);

  return (
    <dialog
      {...dialogProps}
      ref={(node) => {
        addDialogRef(dialogKey, node);
      }}
      open={defaultOpened}
    >
      {children}
    </dialog>
  );
}
