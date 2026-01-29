
import { Box, Card, Typography,CardContent, TextField,Button } from "@mui/material";
import {Controller, useForm} from "react-hook-form"
import { SignupYupValidation } from '../../service/Validation/auth.validation';
import { useNavigate } from 'react-router-dom';
import { yupResolver } from "@hookform/resolvers/yup";
import { register } from "../../Hooks/Redux-Toolkit/Slice/auth.slice";
import { toast } from "sonner";
import { useAppDispatch, useAppSeletor } from "../../Hooks/utils/redux";

const Register = () => {
  const { loading, error } = useAppSeletor((state) => state.auth);
  console.log("laoding, error", loading, error);
  const dispatch = useAppDispatch();
   const navigate = useNavigate();
 const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(SignupYupValidation),
    defaultValues: {
      name: "",
      email: "",
      password: "",
    },
  });
const handleSingupValidation = async(data: {name: string, email: string, password: string}) => {
  const response = await dispatch(register(data));
  if (response.type === "auth/regsiter/fulfilled") {
    console.log("success");
    toast.success(response?.payload?.message);
    navigate("/login");
    reset();
  } else {
    console.log("error");
    toast.error(response?.payload?.response?.data?.message || "Something went wrong!!")
    
  }
  console.log("response from regsiter", response);
  
}
  return (
      <>
          <Box
        sx={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          bgcolor: "background.default",
          px: 2,
        }}
      >
        <Card sx={{ width: 420 }}>
          <CardContent sx={{ px: 4, py: 5 }}>
            <Typography variant="h4" textAlign="center" mb={1}>
              Create Account
            </Typography>

            <Typography variant="body2" textAlign="center" mb={4}>
              Sign up to get started
            </Typography>

            <form onSubmit={handleSubmit(handleSingupValidation)}>
              <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
                <Controller
                  name="name"
                  control={control}
                  render={({ field }) => (
                    <TextField
                      {...field}
                      label="Name"
                      placeholder="Enter your name"
                      error={!!errors.name}
                      helperText={errors.name?.message}
                      fullWidth
                    />
                  )}
                />

                <Controller
                  name="email"
                  control={control}
                  render={({ field }) => (
                    <TextField
                      {...field}
                      label="Email"
                      placeholder="Enter your email"
                      error={!!errors.email}
                      helperText={errors.email?.message}
                      fullWidth
                    />
                  )}
                />

                <Controller
                  name="password"
                  control={control}
                  render={({ field }) => (
                    <TextField
                      {...field}
                      label="Password"
                      type="password"
                      placeholder="Enter your password"
                      error={!!errors.password}
                      helperText={errors.password?.message}
                      fullWidth
                    />
                  )}
                />

                <Button
                  fullWidth
                  type="submit"
                  variant="contained"
                  color="primary"
                  disabled={loading}
                >
                  <Typography variant="button">
                    {loading ? "Loading" : "Signup"}
                  </Typography>
                </Button>

                <Typography variant="body2" textAlign="center" mt={2}>
                  Already have an account?
                  <Typography
                    component="span"
                    sx={{
                      color: "primary.main",
                      fontWeight: 600,
                      cursor: "pointer",
                      ml: 0.5,
                      "&:hover": {
                        textDecoration: "underline",
                        opacity: 0.85,
                      },
                    }}
                    onClick={() => navigate("/login")}
                  >
                    Sign In
                  </Typography>
                </Typography>
              </Box>
            </form>
          </CardContent>
        </Card>
      </Box>
      </>
  )
}

export default Register