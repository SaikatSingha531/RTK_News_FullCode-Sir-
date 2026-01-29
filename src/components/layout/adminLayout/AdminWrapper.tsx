import { Outlet, NavLink, useNavigate } from 'react-router-dom'
import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  Drawer,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Avatar,
  IconButton
} from '@mui/material'

import DashboardIcon from '@mui/icons-material/Dashboard'
import ArticleIcon from '@mui/icons-material/Article'
import PeopleIcon from '@mui/icons-material/People'
import LogoutIcon from '@mui/icons-material/Logout'
import { useAppDispatch, useAppSeletor } from '../../../Hooks/utils/redux'
import { logout } from '../../../Hooks/Redux-Toolkit/Slice/auth.slice'
import { toast } from 'sonner'

const drawerWidth = 240

const AdminWrapper = () => {
const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const {  user, token } = useAppSeletor(
    (state) => state.auth,
  );

   if (!token || !user) {
    navigate("/login", { replace: true })
    return null
  }

  const handleLogout = () => {
  dispatch(logout());
  toast.success("Logged out successfully");
  navigate("/login", { replace: true });
};

  

  return (
    <Box sx={{ display: 'flex' }}>
      <AppBar
        position="fixed"
        sx={{
          width: `calc(100% - ${drawerWidth}px)`,
          ml: `${drawerWidth}px`
        }}
      >
        <Toolbar sx={{ display: 'flex', justifyContent: 'space-between' }}>
          <Typography variant="h6">Admin Panel</Typography>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Typography variant="body2">{user.name}</Typography>
            <Avatar>{user.name[0]}</Avatar>
            <IconButton color="inherit" onClick={handleLogout}>
              <LogoutIcon />
            </IconButton>
          </Box>
        </Toolbar>
      </AppBar>
      <Drawer
        variant="permanent"
        sx={{
          width: drawerWidth,
          flexShrink: 0,
          '& .MuiDrawer-paper': {
            width: drawerWidth,
            boxSizing: 'border-box'
          }
        }}
      >
        <Toolbar />
        <List>
          <ListItem
            // button
            component={NavLink}
            to="/admin/dashboard"
          >
            <ListItemIcon>
              <DashboardIcon />
            </ListItemIcon>
            <ListItemText primary="Dashboard" />
          </ListItem>

          <ListItem
            // button
            component={NavLink}
            to="/admin/news"
          >
            <ListItemIcon>
              <ArticleIcon />
            </ListItemIcon>
            <ListItemText primary="News" />
          </ListItem>

          <ListItem
            // button
            component={NavLink}
            to="/admin/users"
          >
            <ListItemIcon>
              <PeopleIcon />
            </ListItemIcon>
            <ListItemText primary="Users" />
          </ListItem>
        </List>
      </Drawer>
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: 3,
          mt: 8
        }}
      >
        <Outlet />
      </Box>
    </Box>
  )
}

export default AdminWrapper
