import { useEffect, useState } from "react";
import {
  addNews,
  closeDialog,
  deleteNews,
  getAdminNews,
  openAddDialog,
  openEditDialog,
  setLimit,
  setPage,
  updateNews,
} from "../../Hooks/Redux-Toolkit/Slice/news.slice";
import {
  Box,
  Button,
  Chip,
  Container,
  Dialog,
  DialogActions,
  DialogContent,
  FormControlLabel,
  IconButton,
  Stack,
  Switch,
  TextField,
  Typography,
} from "@mui/material";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { NewsYupValidation } from "../../service/Validation/auth.validation";
import { toast } from "sonner";
import { useAppDispatch, useAppSeletor } from "../../Hooks/utils/redux";
import type { NewsFormValues } from "../../typescript/interface/news.interface";
import { EditOutlined, DeleteOutline } from "@mui/icons-material";
import type { Column } from "../../typescript/type/component.type";
import DynamicTable from "../../components/Table";

const News = () => {
  const dispatch = useAppDispatch();
  const { dialog, loading, adminNews, pagination, table } = useAppSeletor(
    (state) => state.news,
  );
  console.log("pagination", pagination);

  //form
  const {
    control,
    handleSubmit,
    reset,
    watch,
    formState: { errors },
  } = useForm<NewsFormValues>({
    resolver: yupResolver(NewsYupValidation),
    defaultValues: {
      title: "",
      content: "",
      category: "",
      isPublished: true,
    },
  });

  const [profilePic, setProfilePic] = useState<File | null>(null);
  const [previewProfilePic, setPreviewProfilePic] = useState<string | null>(
    null,
  );
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {
      const file = e.target.files[0];
      setProfilePic(file);
      setPreviewProfilePic(URL.createObjectURL(file));
    }
  };

  //for dialog
  useEffect(() => {
    if (dialog.mode === "edit" && dialog.selectedNews) {
      reset(dialog.selectedNews);
      if (dialog.selectedNews.image) {
        setPreviewProfilePic(dialog.selectedNews.image.url);
      }
    } else {
      reset({
        title: "",
        content: "",
        category: "",
        isPublished: true,
      });
      setProfilePic(null);
      setPreviewProfilePic(null);
    }
  }, [dialog, reset]);

  //table
  useEffect(() => {
    dispatch(
      getAdminNews({
        page: table.page,
        limit: table.limit,
      }),
    );
  }, [dispatch, table.page, table.limit]);

  const handleAddNews = async (data: NewsFormValues) => {
    try {
      if (dialog.mode === "add") {
        const res = await dispatch(addNews({ data, profilePic })).unwrap();
        toast.success(res.message);
      } else if (dialog.mode === "edit" && dialog.selectedNews) {
        const res = await dispatch(
          updateNews({
            id: dialog.selectedNews._id,
            data,
            image: profilePic,
          }),
        ).unwrap();
        toast.success(res.message);
      }
      dispatch(closeDialog());
      dispatch(getAdminNews({ page: table.page, limit: table.limit }));
    } catch (err: any) {
      toast.error(err || "Action failed");
    }
  };

  // delete
  const handleDeleteNews = async (id: string) => {
    if (!confirm("Are you sure you want to delete this news?")) return;

    try {
      await dispatch(deleteNews(id)).unwrap();
      dispatch(getAdminNews({ page: table.page, limit: table.limit }));
      toast.success("News deleted successfully");
    } catch (err: any) {
      toast.error(err || "Delete failed");
    }
  };

  const newsColumns: Column<any>[] = [
    {
      key: "title",
      label: "Title",
      render: (row) => <strong>{row.title}</strong>,
    },
    {
      key: "category",
      label: "Category",
    },
    {
      key: "status",
      label: "Status",
      render: (row) => (
        <Chip
          label={row.isPublished ? "Published" : "Draft"}
          size="small"
          color={row.isPublished ? "success" : "default"}
        />
      ),
    },
    {
      key: "actions",
      label: "Actions",
      align: "center",
      render: (row) => (
        <Stack direction="row" spacing={1} justifyContent="center">
          <Switch size="small" checked={row.isPublished} color="success" />

          <IconButton
            size="small"
            color="primary"
            onClick={() => dispatch(openEditDialog(row))}
          >
            <EditOutlined fontSize="small" />
          </IconButton>

          <IconButton
            size="small"
            color="error"
            onClick={() => handleDeleteNews(row._id)}
          >
            <DeleteOutline fontSize="small" />
          </IconButton>
        </Stack>
      ),
    },
  ];

  return (
    <Container maxWidth="xl">
      <Box display="flex" justifyContent="space-between" alignItems="center">
        <Typography variant="h3">News List</Typography>

        <Button
          variant="contained"
          onClick={() => dispatch(openAddDialog())}
        >
          Add
        </Button>
      </Box>
      <DynamicTable
        rows={adminNews}
        columns={newsColumns}
        loading={loading}
        page={table.page}
        limit={table.limit}
        total={pagination?.totalResults ?? 0}
        rowKey={(row) => row._id}
        onPageChange={(page) => dispatch(setPage(page))}
        onLimitChange={(limit) => dispatch(setLimit(limit))}
      />

      {/* dialog */}
      <Dialog
        // open={openAddNews}
        // onClose={() => setOpenAddNews(false)}
        open={dialog.open}
        onClose={() => dispatch(closeDialog())}
        fullWidth
        maxWidth="md"
        PaperProps={{
          sx: {
            borderRadius: 3,
            overflow: "hidden",
          },
        }}
      >
        <form onSubmit={handleSubmit(handleAddNews)}>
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
              Add News
            </Typography>

            <FormControlLabel
              control={
                <Controller
                  name="isPublished"
                  control={control}
                  render={({ field }) => (
                    <Switch {...field} checked={field.value} color="success" />
                  )}
                />
              }
              label={
                <Typography
                  color={
                    watch("isPublished") ? "success.main" : "text.secondary"
                  }
                  fontWeight={500}
                >
                  {watch("isPublished") ? "Published" : "Unpublished"}
                </Typography>
              }
            />
          </Box>

          {/* Content */}
          <DialogContent sx={{ p: 3 }}>
            <Box display="grid" gridTemplateColumns="2fr 1fr" gap={4}>
              {/* Left Form */}
              <Box display="flex" flexDirection="column" gap={3}>
                <Controller
                  name="title"
                  control={control}
                  render={({ field }) => (
                    <TextField
                      {...field}
                      label="Title"
                      error={!!errors.title}
                      helperText={errors.title?.message}
                      fullWidth
                    />
                  )}
                />

                <Controller
                  name="category"
                  control={control}
                  render={({ field }) => (
                    <TextField
                      {...field}
                      label="Category"
                      error={!!errors.category}
                      helperText={errors.category?.message}
                      fullWidth
                    />
                  )}
                />

                <Controller
                  name="content"
                  control={control}
                  render={({ field }) => (
                    <TextField
                      {...field}
                      label="Content"
                      multiline
                      rows={5}
                      error={!!errors.content}
                      helperText={errors.content?.message}
                      fullWidth
                    />
                  )}
                />
              </Box>

              {/* Right Image Upload */}
              <Box
                display="flex"
                flexDirection="column"
                alignItems="center"
                gap={2}
              >
                <Box
                  sx={{
                    width: "100%",
                    height: 240,
                    borderRadius: 3,
                    border: "2px dashed",
                    borderColor: "divider",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    cursor: "pointer",
                    overflow: "hidden",
                    transition: "0.3s",
                    "&:hover": {
                      borderColor: "primary.main",
                    },
                  }}
                  component="label"
                >
                  {previewProfilePic ? (
                    <Box
                      component="img"
                      src={previewProfilePic}
                      sx={{ width: "100%", height: "100%", objectFit: "cover" }}
                    />
                  ) : (
                    <Box textAlign="center">
                      <Typography fontWeight={500}>Upload Image</Typography>
                      <Typography variant="caption" color="text.secondary">
                        JPG / PNG
                      </Typography>
                    </Box>
                  )}

                  <input
                    hidden
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                  />
                </Box>

                {previewProfilePic && (
                  <Button
                    size="small"
                    color="error"
                    onClick={() => {
                      setProfilePic(null);
                      setPreviewProfilePic(null);
                    }}
                  >
                    Remove Image
                  </Button>
                )}
              </Box>
            </Box>
          </DialogContent>

          {/* Footer */}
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
              {loading ? "Saving..." : "Publish News"}
            </Button>
          </DialogActions>
        </form>
      </Dialog>
    </Container>
  );
};

export default News;
