import { Box, Grid } from "@mui/material";
import RegisterationStats from "../../page-utils/Home/RegisterationStats";

const Home = () => {
  return (
    <Box m={'16px'}>
        <Grid container spacing={2}>
          <Grid item xs={12 } lg={4}>
            <RegisterationStats/>
            <RegisterationStats/>
            <RegisterationStats/>
            <RegisterationStats/>
            <RegisterationStats/>
          </Grid>
          <Grid item xs={12} lg={8}>
          </Grid>
        </Grid>
      </Box>
  );
};
export default Home;
