import { Button, Dialog, DialogActions, DialogContent, DialogTitle, Divider, TextField, Stack } from '@mui/material';
import { LoadingButton } from '@mui/lab';
import { TypographyStyles } from '../../../_metronic/partials/layout/theme-mode/styled/Common.styles';
import { useState } from 'react';
import { useAddRanges } from '../../services/Core/query';

type AgeGroupDialogProps = {
  showDialog: boolean;
  setShowDialog: React.Dispatch<React.SetStateAction<boolean>>;
};

const AgeGroupDialog = ({ showDialog, setShowDialog }: AgeGroupDialogProps) => {
  const [name, setName] = useState('');
  const [fromAge, setFromAge] = useState('');
  const [toAge, setToAge] = useState('');

  const { mutate: addRange, isPending: isAddRangePending } = useAddRanges();

  const handleAdd = () => {
    addRange(
      {
        name,
        from_age: fromAge,
        to_age: toAge,
      },
      {
        onSuccess: () => {
          setShowDialog(false);
          setName('');
          setFromAge('');
          setToAge('');
        },
      },
    );
  };

  return (
    <Dialog
      open={showDialog}
      onClose={() => setShowDialog(false)}
      maxWidth={false}
      fullWidth={false}
      sx={{
        '& .MuiDialog-paper': {
          width: '800px',
          borderRadius: '12px',
        },
      }}
    >
      <DialogTitle style={TypographyStyles.h6}>افزودن رده سنی</DialogTitle>
      <Divider />
      <DialogContent>
        <Stack spacing={2} direction="row" sx={{ mt: 2 }}>
          <TextField fullWidth label="عنوان رده سنی" value={name} onChange={(e) => setName(e.target.value)} />
          <TextField
            fullWidth
            type="date"
            label="کف سن"
            InputLabelProps={{ shrink: true }}
            value={fromAge}
            onChange={(e) => setFromAge(e.target.value)}
          />
          <TextField
            fullWidth
            type="date"
            label="سقف سن"
            InputLabelProps={{ shrink: true }}
            value={toAge}
            onChange={(e) => setToAge(e.target.value)}
          />
        </Stack>
      </DialogContent>
      <DialogActions sx={{ p: 2, gap: 2 }}>
        <Button onClick={() => setShowDialog(false)} variant="outlined" color="secondary">
          انصراف
        </Button>
        <LoadingButton variant="contained" loading={isAddRangePending} onClick={handleAdd}>
          افزودن
        </LoadingButton>
      </DialogActions>
    </Dialog>
  );
};

export default AgeGroupDialog;
