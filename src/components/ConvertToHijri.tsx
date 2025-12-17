import React, {useState} from 'react';

const hijriCalendar = (date) => {
  let dateNew = date;
  if (dateNew == null) {
    dateNew = new Date();
  }
  let today = dateNew;
  let day = today.getDate();
  let month = today.getMonth();
  let year = today.getFullYear();
  let m = month + 1;
  let y = year;
  if (m < 3) {
    y -= 1;
    m += 12;
  }
  let a = Math.floor(y / 100);
  let b = 2 - a + Math.floor(a / 4);

  if (y < 1583) b = 0;
  if (y == 1582) {
    if (m > 10) b = -10;
    if (m == 10) {
      b = 0;
      if (day > 4) b = -10;
    }
  }

  let jd =
    Math.floor(365.25 * (y + 4716)) +
    Math.floor(30.6001 * (m + 1)) +
    day +
    b -
    1524;

  b = 0;
  if (jd > 2299160) {
    a = Math.floor((jd - 1867216.25) / 36524.25);
    b = 1 + a - Math.floor(a / 4);
  }

  let bb = jd + b + 1524;
  let cc = Math.floor((bb - 122.1) / 365.25);
  let dd = Math.floor(365.25 * cc);
  let ee = Math.floor((bb - dd) / 30.6001);
  day = bb - dd - Math.floor(30.6001 * ee);
  month = ee - 1;

  if (ee > 13) {
    cc += 1;
    month = ee - 13;
  }
  year = cc - 4716;
  let wd = ((jd + 1) % 7) + 1;

  let iyear = 10631 / 30;
  let epochastro = 1948084;
  let epochcivil = 1948085;

  let shift1 = 8.01 / 60;

  let z = jd - epochastro;
  let cyc = Math.floor(z / 10631);
  z = z - 10631 * cyc;
  let j = Math.floor((z - shift1) / iyear);
  let iy = 30 * cyc + j;
  z = z - Math.floor(j * iyear + shift1);
  let im = Math.floor((z + 28.5001) / 29.5);

  if (im == 13) im = 12;
  let id = z - Math.floor(29.5001 * im - 29);

  return [
    day, //calculated day (CE)
    month - 1, //calculated month (CE)
    year, //calculated year (CE)
    jd - 1, //julian day number
    wd - 1, //weekday number
    id, //islamic date
    im - 1, //islamic month
    iy, //islamic year
  ];
};

const writeIslamicDate = (date) => {
  const wdNames = [
    'Ahad',
    'Ithnin',
    'Thulatha',
    'Arbaa',
    'Khams',
    'Jumuah',
    'Sabt',
  ];
  const iMonthNames = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
  const iDate = hijriCalendar(date);
  const outputIslamicDate =
    iDate[5] + '/' + iMonthNames[iDate[6]] + '/' + iDate[7];
  return outputIslamicDate;
};

export const gregHijri = (date) => {
  const hijri_date = writeIslamicDate(date);
  const hijri = {
    day: hijri_date.split('/')[0],
    month: hijri_date.split('/')[1],
    year: hijri_date.split('/')[2],
  };
  return hijri_date;
};
