import { ConfirmModal } from "decky-frontend-lib";
import { VFC } from "react";

interface UsageWarningModalProps {
    closeModal: () => void
    onOk: () => void
    onCancel: () => void
}

export const UsageWarningModal: VFC<UsageWarningModalProps> = ({ closeModal, onOk, onCancel }) => {
    return (
        <ConfirmModal
            strTitle='WARNING'
            strOKButtonText='I Understand'
            strCancelButtonText='Back'
            onOK={() => {
                closeModal()
                onOk()
            }}
            onCancel={() => {
                closeModal()
                onCancel()
            }}
            closeModal={closeModal}
        >
            This plugin uses the Steam Deck's implementation of CEF which has known security vulnerabilities. Caution is advised when navigating external sites and it is not recommended to login to personal accounts. Use at your own risk.
        </ConfirmModal>
    )
}
