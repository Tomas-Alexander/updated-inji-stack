import MuiIconButton from '@mui/material/IconButton';
import { SxProps, Theme } from '@mui/material/styles';

interface IIconButton {
  disabled?: boolean;
  onClick?: () => void;
  children: React.ReactNode;
  size?: 'small' | 'medium' | 'large' | undefined;
  color?:
  | 'inherit'
  | 'primary'
  | 'secondary'
  | 'success'
  | 'error'
  | 'info'
  | 'warning';
  sx?: SxProps<Theme>;
}

export const IconButton = ({
  disabled,
  onClick,
  children,
  size = 'medium',
  color = 'primary',
  sx
}: IIconButton) => {
  return (
    <MuiIconButton
      size={size}
      disabled={disabled}
      onClick={onClick}
      color={color}
      sx={sx}
    >
      {children}
    </MuiIconButton>
  );
};
