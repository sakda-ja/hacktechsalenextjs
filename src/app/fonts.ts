

import { Sarabun,Kanit } from 'next/font/google';


//Golbal Fonts ประกาศรายละเอียดสำหรับเรียกใช้
const sarabun = Sarabun({
      subsets:['thai'],
      weight:['100','200','300','400','500','600','700','800'],
      display:'swap',
      variable:'--font-sarabun'
});


const kanit = Kanit({
      subsets:['thai'],
      weight:['100','200','300','400','500','600','700','800'],
      display:'swap',
      variable:'--font-kanit'
});

//ส่งออกไปใช้
export { sarabun , kanit};
