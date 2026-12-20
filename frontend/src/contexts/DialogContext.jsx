import { useRef, useContext, createContext } from "react";

const DialogContext = createContext();

export function DialogProvider({ children }) {
  const modalRef = useRef(new Map());

  const addDialogRef = (key, nodeRef) => modalRef.current.set(key, nodeRef);
  const deleteDialogRef = (key) => modalRef.current.delete(key);

  return (
    <DialogContext.Provider
      value={{
        modalRef,
        addDialogRef,
        deleteDialogRef,
      }}
    >
      {children}
    </DialogContext.Provider>
  );
}

export function useDialog() {
  const context = useContext(DialogContext);

  if (!context)
    throw new Error("Canot use context without a provider: DialogContext");

  return context;
}
