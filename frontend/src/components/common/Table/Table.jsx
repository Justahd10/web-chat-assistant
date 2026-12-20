import "./Table.css";

/**
 * @typedef {import("react").TableHTMLAttributes<HTMLTableElement>} TableRootProps
 */

/** @param {TableRootProps} props */
function TableRoot({ children, ...tableProps }) {
  return (
    <table {...tableProps}>
      {children}
    </table>
  )
}

/** @param {import("react").HTMLAttributes<HTMLTableSectionElement>} props */
function TableBody({ children, ...bodyProps }) {
  return (
    <tbody {...bodyProps}>
      {children}
    </tbody>
  )
}

/** @param {import("react").HTMLAttributes<HTMLTableRowElement>} props */
function TableRow({ children, ...rowProps }) {
  return (
    <tr {...rowProps}>
      {children}
    </tr>
  )
}

/**
 * @typedef {(
 *   import("react").ThHTMLAttributes<HTMLTableCellElement> & {
 *     type: "header",
 *     label: string
 *   }
 * ) | (
 *   import("react").TdHTMLAttributes<HTMLTableCellElement> & {
 *     type: "value",
 *     label: string
 *   }
 * )} TableValueProps
 */

/** @param {TableValueProps} props */
function TableValue({ type, label, className, ...cellProps }) {
  const cellClassName = className
    ? `table-value ${className}`
    : "table-value";

  return (
    type === "header" ? (
      <th {...cellProps} className={cellClassName}>
        {label}
      </th>
    ) : (
      <td {...cellProps} className={cellClassName}>
        {label}
      </td>
    )
  )
}

export default {
  'Root': TableRoot,
  'Body': TableBody,
  'Row': TableRow,
  'Value': TableValue
};