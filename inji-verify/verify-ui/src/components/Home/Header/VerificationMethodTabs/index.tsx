import React, { useEffect } from "react";
import { useAppDispatch } from "../../../../redux/hooks";
import { useVerificationFlowSelector } from "../../../../redux/features/verification/verification.selector";
import { goToHomeScreen } from "../../../../redux/features/verification/verification.slice";
import { VerificationMethod } from "../../../../types/data-types";
import { Pages } from "../../../../utils/config";
import { useTranslation } from 'react-i18next';
import { useNavigate } from "react-router-dom";
import { resetVpRequest } from "../../../../redux/features/verify/vpVerificationState";
import Tabs from '@mui/material/Tabs';
import { Tab as MUITab } from '@mui/material';
import { theme } from "../../../../themes/mui-theme";
import FileUploadOutlinedIcon from '@mui/icons-material/FileUploadOutlined';
import QrCodeScannerOutlinedIcon from '@mui/icons-material/QrCodeScannerOutlined';
import GradingOutlinedIcon from '@mui/icons-material/GradingOutlined';
import { useBreakpoint } from "../../../../hooks/useBreakpoint";

const Tab = ({
  icon: Icon,
  active,
  label,
  disabled,
  onClick,
}: {
  icon: React.ElementType;
  active: boolean;
  label: string;
  disabled?: boolean;
  onClick?: () => void;
}) => {

  const { isMobile } = useBreakpoint();
  return (
    <MUITab
      sx={{
        flex: 1,
        maxWidth: "none",
      }}
      style={{
        borderRadius: "8px",
        fontWeight: active ? "bold" : "600",
        background: active ? `${theme.palette.info.main}10` : "",
        color: active ? theme.palette.primary.main : "",
      }} label={label} onClick={onClick} disabled={disabled} icon={<Icon />} iconPosition={isMobile ? 'top' : 'start'} />
  );
};

function VerificationMethodTabs(props: any) {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const method = useVerificationFlowSelector((state) => state.method);
  const { t } = useTranslation('Tab')

  const [value, setValue] = React.useState(0);

  useEffect(() => {
    setValue(() => handleChange(method))
  }, [method])

  const handleChange = (method: string) => {
    if (method === "UPLOAD") return 0
    if (method === "SCAN") return 1
    if (method === "VERIFY") return 2
    return 0
  };

  function switchToVerificationMethod(method: VerificationMethod) {
    dispatch(goToHomeScreen({ method }));
    dispatch(resetVpRequest());
  }

  return (
    <div style={{ width: "100%", marginBottom: "16px" }}>
      <Tabs
        value={value}
        scrollButtons="auto"
        centered
      >
        <Tab
          icon={FileUploadOutlinedIcon}
          active={method === "UPLOAD"}
          label={t('upload')}
          onClick={() => {
            switchToVerificationMethod("UPLOAD");
            navigate(Pages.Home);
          }}
        />
        <Tab
          icon={QrCodeScannerOutlinedIcon}
          active={method === "SCAN"}
          label={t('scan')}
          onClick={() => {
            switchToVerificationMethod("SCAN");
            navigate(Pages.Scan);
          }}
        />
        <Tab
          icon={GradingOutlinedIcon}
          active={method === "VERIFY"}
          label={t('VP_Verification')}
          onClick={() => {
            switchToVerificationMethod("VERIFY");
            navigate(Pages.VerifyCredentials);
          }}
        />
        {/* <Tab
          id="ble-tab"
          active={false}
          label={t('ble')}
          disabled
          onClick={showAlert}
        /> */}
      </Tabs>
    </div >
  );
}

export default VerificationMethodTabs;
