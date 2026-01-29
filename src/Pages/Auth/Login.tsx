import {
  Box,
  Card,
  Typography,
  CardContent,
  TextField,
  Button,
} from "@mui/material";
import { Controller, useForm } from "react-hook-form";
import { SigninYupValidation } from "../../service/Validation/auth.validation";
import { useNavigate } from "react-router-dom";
import { yupResolver } from "@hookform/resolvers/yup";
import { toast } from "sonner";
import {
  login
} from "../../Hooks/Redux-Toolkit/Slice/auth.slice";
import { useEffect } from "react";
import { useAppDispatch, useAppSeletor } from "../../Hooks/utils/redux";

const Login = () => {
  const navigate = useNavigate();
  const { loading, error, token, user, role } = useAppSeletor(
    (state) => state.auth,
  );
  console.log("laoding, error", loading, error, token, user, role);
  const dispatch = useAppDispatch();
  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(SigninYupValidation),
    defaultValues: {
      email: "",
      password: "",
    },
  });
  const handleSignin = async (data: { email: string; password: string }) => {
    // console.log("login data", data);
    const response = await dispatch(login(data));
    // const response = await dispatch(loginwithRefreshtoken(data));
    console.log("respose from login", response);

    if (response.type === "auth/login/fulfilled") {
      console.log("success");
      toast.success(response?.payload?.message);
      if (response?.payload?.user?.role === "admin") {
        navigate("/admin/news");
      } else {
        navigate("/");
      }
      reset();
    } else {
      console.log("error");
      toast.error(
        response?.payload?.response?.data?.message || "Something went wrong!!",
      );
    }
    console.log("response from login", response);
  };
  useEffect(() => {
    if (token && role === "admin") {
      navigate("/admin/news");
    } else if (token) {
      navigate("/");
    } else {
      navigate("/login");
    }
  }, [token, role, navigate]);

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
              Login
            </Typography>

            <Typography variant="body2" textAlign="center" mb={4}>
              Sign in to get started
            </Typography>

            <form onSubmit={handleSubmit(handleSignin)}>
              <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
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
                    {loading ? "loading" : "Signin"}
                  </Typography>
                </Button>

                <Typography variant="body2" textAlign="center" mt={2}>
                  create new account?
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
                    onClick={() => navigate("/register")}
                  >
                    Sign up
                  </Typography>
                </Typography>
              </Box>
            </form>
          </CardContent>
        </Card>
      </Box>
    </>
  );
};

export default Login;
