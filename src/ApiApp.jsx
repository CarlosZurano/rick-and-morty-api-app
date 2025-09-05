import { useEffect, useState } from "react";
import axios from "axios";
import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  CardActions,
  Button,
  Grid,
  Container
} from "@mui/material";

export const ApiApp = () => {
  const url = "https://rickandmortyapi.com/api/character";
  const [data, setData] = useState([]);
  const [info, setInfo] = useState({});

  useEffect(() => {
    const fechData = async () => {
      try {
        const response = await axios.get(url);
        setData(response.data.results);
        setInfo(response.data.info);
      } catch (error) {
        console.log("Error", error);
      }
    };
    fechData();
  }, []);

  return (
    <Container sx={{ py: 5 }}>
      <Typography variant="h3" align="center" gutterBottom>
        Rick & Morty Characters
      </Typography>

      <Grid container spacing={8} justifyContent="center">
        {data.map((character) => (
          <Grid item key={character.id} xs={12} sm={6} md={4} lg={3}>
            <Card sx={{ height: "100%", display: "flex", flexDirection: "column" }}>
              <CardMedia
                component="img"
                image={character.image}
                alt={character.name}
                sx={{ height: 250, objectFit: "cover" }}
              />
              <CardContent sx={{ textAlign: "center" }}>
                <Typography variant="h6" component="div">
                  {character.name}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {character.species} - {character.status} - {character.gender}
                </Typography>
              </CardContent>
              <CardActions sx={{ justifyContent: "center" }}>
                <Button size="small">Details</Button>
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
};
