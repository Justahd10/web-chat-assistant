export default {
  close: ({ style }) => (
    <svg style={style} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M6.4,19L5,17.6L10.6,12L5,6.4L6.4,5L12,10.6L17.6,5L19,6.4L13.4,12L19,17.6L17.6,19L12,13.4L6.4,19Z" /></svg>
  ),
  add: ({ style }) => (
    <svg style={style} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M11,13H5V11h6V5h2v6h6v2H13v6H11V13Z" /></svg>
  ),
  delete: ({ style }) => (
    <svg style={style} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M7,21q-0.82,0-1.41-0.59T5,19V6H4V4H9V3h6V4h5V6H19V19q0,0.82-0.59,1.41T17,21H7ZM17,6H7V19H17V6ZM9,17h2V8H9v9Zm4,0h2V8H13v9ZM7,6V19V6Z" /></svg>
  ),
  search: ({ style }) => (
    <svg style={style} xmlns="http://www.w3.org/2000/svg" class="icon" viewBox="0 0 1024 1024"><path d="M480 113.066667a366.933333 366.933333 0 1 0 232.533333 650.794666L849.066667 900.266667A36.266667 36.266667 0 0 0 900.266667 849.066667l-136.490667-136.448A366.933333 366.933333 0 0 0 480 113.066667z m-294.4 366.933333a294.4 294.4 0 1 1 588.8 0 294.4 294.4 0 0 1-588.8 0z" /></svg>
  ),
  openMenu: ({ style }) => (
    <svg style={style} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M3,18V16H21v2H3Zm0-5V11H21v2H3ZM3,8V6H21V8H3Z" /></svg>
  ),
  closeMenu: ({ style }) => (
    <svg style={style} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M3,18V16H16v2H3Zm16.6-1l-5-5l5-5L21,8.4L17.4,12L21,15.6L19.6,17ZM3,13V11H13v2H3ZM3,8V6H16V8H3Z" /></svg>
  ),
  refresh: ({ style }) => (
    <svg style={style} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
      <path d="M21 12C21 16.9706 16.9706 21 12 21C9.69494 21 7.59227 20.1334 6 18.7083L3 16M3 12C3 7.02944 7.02944 3 12 3C14.3051 3 16.4077 3.86656 18 5.29168L21 8M3 21V16M3 16H8M21 3V8M21 8H16" stroke="#000000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
    </svg>
  ),
  copy: ({ style }) => (
    <svg style={style} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M9,18q-0.82,0-1.41-0.59T7,16V4Q7,3.17 7.59,2.59T9,2h9q0.82,0 1.41,0.59T20,4V16q0,0.82-0.59,1.41T18,18H9Zm0-2h9V4H9V16ZM5,22q-0.83,0-1.41-0.59T3,20V6H5V20H16v2H5Zm4-6V4V16Z" /></svg>
  ),
  mail: ({ style }) => (
    <svg style={style} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" ><path d="M4,20q-0.82,0-1.41-0.59T2,18V6Q2,5.18 2.59,4.59T4,4H20q0.83,0 1.41,0.59Q22,5.18 22,6V18q0,0.82-0.59,1.41T20,20H4Zm8-7L4,8V18H20V8l-8,5Zm0-2l8-5H4l8,5ZM4,8V6V8V18V8Z" /></svg>
  ),
  password: ({ style }) => (
    <svg style={style} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M2,19V17H22v2H2Zm1.15-6.05L1.85,12.2L2.7,10.7H1V9.2H2.7L1.85,7.75L3.15,7L4,8.45L4.85,7l1.3,0.75L5.3,9.2H7v1.5H5.3l0.85,1.5l-1.3,0.75L4,11.45l-0.85,1.5Zm8,0L9.85,12.2l0.85-1.5H9V9.2h1.7L9.85,7.75L11.15,7L12,8.45L12.85,7l1.3,0.75L13.3,9.2H15v1.5H13.3l0.85,1.5l-1.3,0.75L12,11.45l-0.85,1.5Zm8,0l-1.3-0.75l0.85-1.5H17V9.2h1.7L17.85,7.75L19.15,7L20,8.45L20.85,7l1.3,0.75L21.3,9.2H23v1.5H21.3l0.85,1.5l-1.3,0.75L20,11.45l-0.85,1.5Z" /></svg>
  ),
  lock: ({ style }) => (
    <svg style={style} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M6,22q-0.82,0-1.41-0.59T4,20V10Q4,9.17 4.59,8.59T6,8H7V6Q7,3.92 8.46,2.46T12,1t3.54,1.46T17,6V8h1q0.82,0 1.41,0.59T20,10V20q0,0.82-0.59,1.41T18,22H6Zm0-2H18V10H6V20Zm7.41-3.59Q14,15.83 14,15t-0.59-1.41T12,13t-1.41,0.59Q10,14.18 10,15t0.59,1.41T12,17t1.41-0.59ZM9,8h6V6q0-1.25-0.88-2.13T12,3T9.88,3.88T9,6V8ZM6,20V10V20Z" /></svg>
  )
}