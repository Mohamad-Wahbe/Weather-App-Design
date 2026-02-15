import "./App.css";

import { useEffect, useState } from "react";

import Button from "@mui/material/Button";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import CloudIcon from "@mui/icons-material/Cloud";
import CircularProgress from "@mui/material/CircularProgress";
import { createTheme, ThemeProvider } from "@mui/material/styles";

import "moment/min/locales";
import moment from "moment/moment";
import { useTranslation } from "react-i18next";

import { useSelector, useDispatch } from "react-redux";

import { fetchWeather } from "./weatherApiSlice";

moment.locale("ar");

const theme = createTheme({
  typography: {
    fontFamily: ["IBM"],
  },
});

function App() {
  const dispatch = useDispatch();

  const isLoading = useSelector((state) => state.weather.isLoading);
  const temp = useSelector((state) => state.weather.weather);

  const { t, i18n } = useTranslation();

  const [dateAndTime, setDateAndTime] = useState("");
  const [locale, setLocale] = useState("ar");

  function handleLanguageClick() {
    const newLocale = locale === "en" ? "ar" : "en";

    setLocale(newLocale);
    i18n.changeLanguage(newLocale);
    moment.locale(newLocale);

    setDateAndTime(moment().format("MMMM Do YYYY, h:mm:ss a"));
  }

  useEffect(() => {
    dispatch(fetchWeather());

    i18n.changeLanguage(locale);
    setDateAndTime(moment().format("MMMM Do YYYY, h:mm:ss a"));
  }, []);

  return (
    <div className="App">
      <ThemeProvider theme={theme}>
        <Container maxWidth="sm" className="main-container">
          <div className="page">
            <div className="weather-card" dir={locale === "ar" ? "rtl" : "ltr"}>
              <div className="city-time" dir={locale === "ar" ? "rtl" : "ltr"}>
                <Typography className="city" variant="h2">
                  {t("Tartous")}
                </Typography>

                <Typography className="date-time" variant="h5">
                  {dateAndTime}
                </Typography>
              </div>

              <hr className="divider" />

              <div className="temp-row">
                <div className="temp-info">
                  <div className="temp-main">
                    {isLoading ? (
                      <CircularProgress className="loading" />
                    ) : null}

                    <Typography className="temp-number" variant="h1">
                      {temp.number}
                    </Typography>

                    <img className="temp-img" src={temp.icon} alt="weather" />
                  </div>

                  <Typography className="temp-desc" variant="h6">
                    {t(temp.description)}
                  </Typography>

                  <div className="minmax-row">
                    <h5>
                      {t("min")} : {temp.min}
                    </h5>

                    <h5 className="minmax-sep">|</h5>

                    <h5>
                      {t("max")} : {temp.max}
                    </h5>
                  </div>
                </div>

                <CloudIcon className="cloud-icon" />
              </div>
            </div>

            <div
              className="translation-bar"
              dir={locale === "ar" ? "rtl" : "ltr"}
            >
              <Button
                variant="text"
                className="translation-btn"
                onClick={handleLanguageClick}
              >
                {locale === "en" ? "Arabic" : "أنجليزي"}
              </Button>
            </div>
          </div>
        </Container>
      </ThemeProvider>
    </div>
  );
}

export default App;
