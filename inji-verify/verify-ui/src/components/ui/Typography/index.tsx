import React from "react";
import MUITypography from "@mui/material/Typography";
import { SxProps, Theme } from '@mui/material/styles';

interface ITypography {
  children: React.ReactNode;
  variant?: 'body1' | 'body2' | 'button' | 'caption' | 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'inherit' | 'overline' | 'subtitle1' | 'subtitle2';
  gutterBottom?: boolean;
  fontWeight?: number | string;
  fontSize?: number | string;
  color?: string
  textAlign?: 'right' | 'left' | 'center'
  lineHeight?: string
  sx?: SxProps<Theme>;
}

export const Typography = ({ children, variant, gutterBottom, fontWeight, fontSize, color, textAlign, lineHeight, sx }: ITypography) => {
  return (
    <MUITypography
      variant={variant ? variant : "body1"}
      gutterBottom={gutterBottom}
      fontWeight={fontWeight}
      fontSize={fontSize}
      color={color}
      textAlign={textAlign ? textAlign : "left"}
      lineHeight={lineHeight}
      sx={sx}
    >
      {children}
    </MUITypography>
  );
};