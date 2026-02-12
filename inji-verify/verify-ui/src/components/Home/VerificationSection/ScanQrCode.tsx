// import React, { useState } from 'react';
// import { GradientScanIcon, QrIcon, WhiteScanIcon } from '../../../utils/theme-utils';
import { QrIcon } from '../../../utils/theme-utils';
import { useAppDispatch } from "../../../redux/hooks";
import { qrReadInit } from "../../../redux/features/verification/verification.slice";
import { checkInternetStatus } from "../../../utils/misc";
import { updateInternetConnectionStatus } from "../../../redux/features/application-state/application-state.slice";
import { ScanOutline } from '../../../utils/theme-utils';
import { useTranslation } from 'react-i18next';
import SensorOccupiedOutlinedIcon from '@mui/icons-material/SensorOccupiedOutlined';
import { Button } from '../../ui/Button';

const Scan = () => {
  const dispatch = useAppDispatch();
  // const [isHover, setHover] = useState(false);
  // const ScanIcon = isHover ? WhiteScanIcon : GradientScanIcon;
  const { t } = useTranslation()
  return (
    <>
      <Button
        fullWidth
        variant='contained'
        color='primary'
        startIcon={<SensorOccupiedOutlinedIcon />}
        onClick={async () => {
          dispatch(
            updateInternetConnectionStatus({
              internetConnectionStatus: "LOADING",
            })
          );
          let isOnline = await checkInternetStatus();
          dispatch(
            updateInternetConnectionStatus({
              internetConnectionStatus: isOnline ? "ONLINE" : "OFFLINE",
            })
          );
          if (isOnline) {
            document.getElementById("trigger-scan")?.click();
          }
        }}
      >
        {t("Common:Button.scan")}
      </Button>

      <button
        id="trigger-scan"
        className="hidden"
        onClick={() => {
          dispatch(qrReadInit({ method: "SCAN" }));
        }}
      />
    </>
  );
};

export const ScanQrCode = () => {
  return (
    <div className="flex flex-col pt-0 pb-[100px] lg:py-[42px] px-0 lg:px-[104px] text-center content-center justify-center">
      <div className="xs:col-end-13">
        <div
          className={`relative grid content-center justify-center w-[275px] h-auto lg:w-[360px] aspect-square my-1.5 mx-auto bg-cover`}
          style={{ backgroundImage: `url(${ScanOutline})` }}
        >
          <div className={`grid bg-[#fff] rounded-[12px] w-[250px] lg:w-[320px] aspect-square content-center justify-center`}></div>
          <div className="absolute top-[58px] left-[90px] lg:top-[165px] lg:left-[50%] lg:translate-x-[-50%] lg:translate-y-[-50%]">
            <QrIcon className="w-[100px]" />
          </div>
          <div
            className="mx-0 my-1.5 text-center inline-flex absolute top-[160px] left-[33px] w-[205px] lg:w-[223px] lg:left-[63px] lg:top-[231px]"
          >
            <Scan />
          </div>
        </div>
      </div>
    </div>
  );
};
