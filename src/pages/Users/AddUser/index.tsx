import { FormProvider, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import {
  Box,
  Button,
  Divider,
  FormControl,
  Stack,
  Typography,
} from "@mui/material";
import LabelControl from "../../../components/label/index.tsx";
import TextBoxControl from "../../../components/textbox";
import { useState } from "react";
import type { AddUserType } from "../../../types/User/AddUser/AddUserInterface"
import { AddUserSchema } from "../../../helpers/validation/User/AddUserValidation";

const AddUser = () => {
  const methods = useForm<AddUserType>({
    resolver: yupResolver(AddUserSchema()),
    defaultValues: {
      userDetails: {
        firstName: "",
        lastName: "",
        emailAddress: "",
      },
    },
  });

  const { handleSubmit, control, reset } = methods;
  const [loading, setLoading] = useState(false);

  const onSubmit = async (data: AddUserType) => {
    if (loading) return;
    setLoading(true);
    try {
      alert("Successfully created user");
      reset();
    } catch (error: any) {
      console.error(error);
     alert("Something went wrong while creating user");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Stack
        sx={{
          display: "flex",
          direction: "row",
          gap: 2,
          margin: 2,
        }}
      >
        <Stack>
          <FormProvider {...methods}>
            <form onSubmit={handleSubmit(onSubmit)}>
              <Box
                sx={{
                  borderRadius: 2,
                  display: "flex",
                  flexDirection: "column",
                  gap: 2,
                }}
              >
                {/* User Details */}
                <Box>
                  <Typography
                    variant="h5"
                    sx={{
                      fontWeight: "semi-bold",
                    }}
                  >
                    User Detail
                  </Typography>
                  <Divider sx={{ marginY: 2 }} />
                  <Box
                    sx={{
                      display: "grid",
                      gap: 2,
                      gridTemplateColumns: {
                        xs: "1fr",
                        sm: "1fr 1fr",
                        md: "repeat(4, 1fr)",
                      },
                    }}
                  >
                    <FormControl>
                      <LabelControl label="First Name" required />

                      <TextBoxControl
                        name="userDetails.firstName"
                        control={control}
                        placeholder="Enter First Name"
                        type="text"
                      />
                    </FormControl>
                    <FormControl>
                      <LabelControl label="Last Name" />

                      <TextBoxControl
                        name="userDetails.lastName"
                        control={control}
                        placeholder="Enter Last Name"
                        type="text"
                      />
                    </FormControl>
                    <FormControl>
                      <LabelControl label="Email Address" required />

                      <TextBoxControl
                        name="userDetails.emailAddress"
                        control={control}
                        placeholder="Enter Email Address"
                        type="text"
                      />
                    </FormControl>
                  </Box>
                </Box>

                {/* Full page Buttons */}
                {/* Add Mode - Buttons */}
                <Box
                  sx={{ display: "flex", justifyContent: "flex-end", gap: 2 }}
                >
                  {/* Save Button */}
                  <Button variant="contained" type="submit">
                    Save
                  </Button>
                  {/* Clear Button */}
                  <Button
                    variant="contained"
                    color="inherit"
                    onClick={() => {
                      reset();
                    }}
                  >
                    Clear
                  </Button>
                </Box>
              </Box>
            </form>
          </FormProvider>
        </Stack>
      </Stack>
    </>
  );
};

export default AddUser;
