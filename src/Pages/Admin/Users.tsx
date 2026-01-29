import { useEffect } from "react";
import { useAppDispatch, useAppSeletor } from "../../Hooks/utils/redux";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import type { UserFormValues } from "../../typescript/interface/user.interface";
import { SignupYupValidation } from "../../service/Validation/auth.validation";
import {
  addUser,
  closeDialog,
  deleteUser,
  getUsers,
  openAddDialog,
  roleChange,
  setLimit,
  setPage,
  setRole,
  statusChange,
} from "../../Hooks/Redux-Toolkit/Slice/user.slice";
import {
  Box,
  Button,
  Chip,
  Container,
  Dialog,
  DialogActions,
  DialogContent,
  IconButton,
  MenuItem,
  Select,
  Stack,
  Switch,
  TextField,
  Typography,
} from "@mui/material";
import { DeleteOutline } from "@mui/icons-material";
import type { Column } from "../../typescript/type/component.type";
import DynamicTable from "../../components/Table";
import { toast } from "sonner";

const Users = () => {
  const dispatch = useAppDispatch();
  const { dialog, loading, users, pagination, table } = useAppSeletor(
    (state) => state.user,
  );
  console.log("pagination", pagination);

  //form
  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<UserFormValues>({
    resolver: yupResolver(SignupYupValidation),
    defaultValues: {
      name: "",
      email: "",
      password: "",
    },
  });

  //table
  useEffect(() => {
    dispatch(
      getUsers({
        page: table.page,
        limit: table.limit,
        role: table.role,
      }),
    );
  }, [dispatch, table.page, table.limit, table.role]);

  // delete
  const handleDeleteUser = async (id: string) => {
    if (!confirm("Are you sure you want to delete this user?")) return;
    try {
      await dispatch(deleteUser(id)).unwrap();
      dispatch(getUsers({ page: table.page, limit: table.limit }));
      toast.success("User deleted successfully");
    } catch (err: any) {
      toast.error(err || "Delete failed");
    }
  };

  const userColumns: Column<any>[] = [
    {
      key: "title",
      label: "Title",
      render: (row) => <strong>{row.name}</strong>,
    },
    {
      key: "email",
      label: "Email",
    },
    {
      key: "role",
      label: "Role",
      render: (row) => <strong>{row.role}</strong>,
    },
    {
      key: "status",
      label: "Status",
      render: (row) => (
        <Chip
          label={row.isActive ? "Active" : "Inactive"}
          size="small"
          color={row.isActive ? "success" : "default"}
        />
      ),
    },
    {
      key: "actions",
      label: "Actions",
      align: "center",
      render: (row) => (
        <Stack direction="row" spacing={1} justifyContent="center">
          <Switch
            size="small"
            checked={row.isActive}
            color="success"
            onChange={() => {
              return row.isActive
                ? dispatch(statusChange({ id: row._id, mode: "disable" }))
                : dispatch(statusChange({ id: row._id, mode: "enable" }));
            }}
          />

          <Select
            size="small"
            value={row.role}
            onChange={(e) => {
              dispatch(
                roleChange({
                  id: row._id,
                  role: e.target.value,
                }),
              );
            }}
            sx={{ minWidth: 100 }}
          >
            <MenuItem value="user">User</MenuItem>
            <MenuItem value="admin">Admin</MenuItem>
            <MenuItem value="editor">Editor</MenuItem>
          </Select>

          <IconButton
            size="small"
            color="error"
            onClick={() => handleDeleteUser(row._id)}
          >
            <DeleteOutline fontSize="small" />
          </IconButton>
        </Stack>
      ),
    },
  ];

  const handleAddUser = async (data: UserFormValues) => {
    try {
      const res = await dispatch(addUser(data)).unwrap();
      dispatch(getUsers({ page: table.page, limit: table.limit }));
      toast.success(res.message);
      reset();
      dispatch(closeDialog());
    } catch (err: any) {
      toast.error(err || "Action failed");
    }
  };

  return (
    <Container maxWidth="xl">
      <Box display="flex" justifyContent="space-between" alignItems="center">
        <Typography variant="h3">User List</Typography>
        <Box>
          <Select
            size="small"
            value={table.role ?? ""}
            displayEmpty
            renderValue={(selected) => {
              if (selected === "") {
                return <em>Select Role</em>;
              }
              return selected;
            }}
            onChange={(e) => {
              dispatch(
                getUsers({
                  page: table.page,
                  limit: table.limit,
                  role: e.target.value,
                }),
              );
              dispatch(setRole(e.target.value));
            }}
            sx={{ mr: 2 }}
          >
            <MenuItem value="">
              <em>Select Role</em>
            </MenuItem>

            <MenuItem value="admin">Admin</MenuItem>
            <MenuItem value="user">User</MenuItem>
            <MenuItem value="editor">Editor</MenuItem>
          </Select>

          <Button variant="contained" onClick={() => dispatch(openAddDialog())}>
            Add
          </Button>
        </Box>
      </Box>
      <DynamicTable
        rows={users}
        columns={userColumns}
        loading={loading}
        page={table.page}
        limit={table.limit}
        total={pagination?.total ?? 0}
        rowKey={(u) => u._id}
        onPageChange={(page) => dispatch(setPage(page))}
        onLimitChange={(limit) => dispatch(setLimit(limit))}
      />

      <Dialog
        // open={openAddNews}
        // onClose={() => setOpenAddNews(false)}
        open={dialog.open}
        onClose={() => dispatch(closeDialog())}
        fullWidth
        maxWidth="sm"
        PaperProps={{
          sx: {
            borderRadius: 3,
            overflow: "hidden",
          },
        }}
      >
        <form onSubmit={handleSubmit(handleAddUser)}>
          <Box
            px={3}
            py={2}
            display="flex"
            alignItems="center"
            justifyContent="space-between"
            borderBottom="1px solid"
            borderColor="divider"
          >
            <Typography variant="h5" fontWeight={600}>
              Add User
            </Typography>
          </Box>

          {/* Content */}
          <DialogContent sx={{ p: 3 }}>
            <Box display="flex" flexDirection="column" gap={3}>
              <Controller
                name="name"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    label="Name"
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
                    error={!!errors.password}
                    helperText={errors.password?.message}
                    fullWidth
                  />
                )}
              />
            </Box>
          </DialogContent>
          <DialogActions
            sx={{
              px: 3,
              py: 2,
              borderTop: "1px solid",
              borderColor: "divider",
            }}
          >
            <Button
              variant="outlined"
              color="inherit"
              // onClick={() => setOpenAddNews(false)}
              onClick={() => dispatch(closeDialog())}
            >
              Cancel
            </Button>

            <Button
              variant="contained"
              color="success"
              type="submit"
              disabled={loading}
            >
              {loading ? "Saving..." : "Save"}
            </Button>
          </DialogActions>
        </form>
      </Dialog>
    </Container>
  );
};

export default Users;
