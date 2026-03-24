import {
  Avatar,
  Box,
  Button,
  Dialog,
  DialogContent,
  Grid,
  TextField,
  Typography,
} from '@mui/material';
import { SystemStyleObject, Theme } from '@mui/system';

import { Card } from '@components/atoms';
import { contactsClient } from '@lib/contactsClient';
import { useState } from 'react';
import { IContact } from 'react-coding-interview-shared/models';

export interface IContactCardProps {
  person: IContact;
  sx?: SystemStyleObject<Theme>;
}

export const ContactCard: React.FC<IContactCardProps> = ({
  person: { id, name, email },
  sx,
}) => {
  const [editing, setEditing] = useState(false);
  const [nameEdit, setName] = useState(name);
  const [emailEdit, setEmail] = useState(email);

  function edit() {
    setEditing(!editing);
  }

  async function send() {
    try {
      await contactsClient.edit(id, nameEdit, emailEdit);


      setEditing(false);
    } catch (e) {
    } finally {
    }
  }

  return (
    <Card sx={sx}>
      <Button onClick={edit}>Edit</Button>

      <Box display="flex" flexDirection="column" alignItems="center">
        <Avatar />
        <Box textAlign="center" mt={2}>
          <Typography variant="subtitle1" lineHeight="1rem">
            {name}
          </Typography>
          <Typography variant="caption" color="text.secondary">
            {email}
          </Typography>
        </Box>
      </Box>

      <Dialog open={editing} onClose={edit}>
        <DialogContent>
          <Typography>What would you like to change?</Typography>

          <Grid mt=".5rem" spacing={2} container>
            <Grid xs={12} md={6} item>
              <TextField
                label="Name"
                value={nameEdit}
                onChange={(e) => setName(e.target.value)}
              />
            </Grid>

            <Grid xs={12} md={6} item>
              <TextField
                label="Email"
                value={emailEdit}
                onChange={(e) => setEmail(e.target.value)}
              />
            </Grid>

            <Grid xs={12} md={6} item>
              <Button onClick={send}>Send</Button>
            </Grid>
          </Grid>
        </DialogContent>
      </Dialog>
    </Card>
  );
};
