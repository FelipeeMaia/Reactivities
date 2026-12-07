import { Group } from "@mui/icons-material";
import { Box, AppBar, Toolbar, Typography, Button, Container, LinearProgress } from "@mui/material";
import { NavLink } from "react-router";
import MenuItemLink from "../shared/components/MenuItemLink";
import { useStore } from "../../lib/hooks/useStore";
import { Observer } from "mobx-react-lite";
import { useAccount } from "../../lib/hooks/useAccount";
import UserMenu from "./UserMenu";

export default function NavBar() {
   const { uiStore } = useStore();
   const { currentUser } = useAccount();

   return (
      <Box sx={{ flexGrow: 1 }}>
         <AppBar position="static"
            sx={{
               backgroundImage: 'linear-gradient(135deg, #731855 0%, #218aae 69%, #aaac20 89%)',
               position: 'relative'
            }}>
            <Container maxWidth='xl'>
               <Toolbar sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                     <Group fontSize="large" />
                     <Button component={NavLink} to='/' color="inherit" sx={{ textTransform: 'none' }}>
                        <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
                           Reactivities
                        </Typography>
                     </Button>
                  </Box>
                  <Box sx={{ display: 'flex', gap: 2 }}>
                     <MenuItemLink to='/activities'>Activities</MenuItemLink>
                     <MenuItemLink to='/counter'>Counter</MenuItemLink>
                     <MenuItemLink to='/errors'>Errors</MenuItemLink>
                  </Box>
                  <Box>
                     <Box sx={{ display: 'flex', alignItems: 'center' }}>
                        {currentUser ? (
                           <UserMenu />
                        ) : (
                           <>
                              <MenuItemLink to="/login">Login</MenuItemLink>
                              <MenuItemLink to="/register">Register</MenuItemLink>
                           </>
                        )}
                     </Box>
                  </Box>
               </Toolbar>
            </Container>
            <Observer>
               {() => uiStore.isLoading ? (
                  <LinearProgress
                     color="secondary"
                     sx={{
                        position: 'absolute',
                        bottom: 0,
                        left: 0,
                        right: 0,
                        height: 4
                     }}
                  />
               ) : null}
            </Observer>
         </AppBar >
      </Box >
   )
}
