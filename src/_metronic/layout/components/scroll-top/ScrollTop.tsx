import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Fab from '@mui/material/Fab';
import Zoom from '@mui/material/Zoom';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';
import useScrollTrigger from '@mui/material/useScrollTrigger';

export function ScrollTop() {
  const { pathname } = useLocation();

  const trigger = useScrollTrigger({
    disableHysteresis: true,
    threshold: 200,
  });

  // اسکرول به بالا بعد از تغییر route
  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [pathname]);

  const handleClick = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <Zoom in={trigger}>
      <Fab
        size="small"
        onClick={handleClick}
        sx={{
          position: 'fixed',
          bottom: 24,
          right: 24,
          zIndex: 1300,
        }}
        aria-label="scroll to top"
      >
        <KeyboardArrowUpIcon />
      </Fab>
    </Zoom>
  );
}
