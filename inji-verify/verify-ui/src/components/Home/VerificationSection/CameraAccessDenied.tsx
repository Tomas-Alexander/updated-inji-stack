// import * as React from "react";
// import { CameraAccessDeniedIcon } from "../../../utils/theme-utils";
import { useTranslation } from "react-i18next";
import NoPhotographyOutlinedIcon from '@mui/icons-material/NoPhotographyOutlined';
import { Button } from '../../ui/Button';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
}

const Modal = ({ isOpen, onClose, children }: ModalProps) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <button
        className="absolute inset-0 bg-black/50 transition-opacity duration-300"
        onClick={onClose}
        aria-label="Close modal"
      />
      <div
        className="relative z-10 transform transition-all duration-300 scale-100 opacity-100"
        role="dialog"
        aria-modal="true"
      >
        {children}
      </div>
    </div>
  );
};

const CameraAccessDenied = ({ open, handleClose }: { open: boolean; handleClose: () => void; }) => {
  const { t } = useTranslation("CameraAccessDenied");

  return (
    <Modal isOpen={open} onClose={handleClose}>
      <div
        className="
          w-[570px]
          max-w-[95vw] lg:max-w-md
          bg-white
          grid
          place-items-center
          rounded-[20px]
          p-[38px]
          shadow-lg
          text-center
          fill-primary
          animate-scaleIn
        "
      >
        <NoPhotographyOutlinedIcon color='info' sx={{ fontSize: "70px" }} />

        <p
          id="camera-access-denied"
          className="font-bold text-mediumTextSize text-cameraDeniedLabel my-3 mx-auto"
        >
          {t("header")}
        </p>

        <p
          id="camera-access-denied-description"
          className="font-normal text-lgNormalTextSize text-cameraDeniedDescription my-3 mx-auto"
        >
          {t("description")}
        </p>

        <Button
          onClick={handleClose}
          fullWidth
          variant='outlined'
          color='info'
        >
          {t('okay')}
        </Button>
      </div>
    </Modal>
  );
};

export default CameraAccessDenied;
