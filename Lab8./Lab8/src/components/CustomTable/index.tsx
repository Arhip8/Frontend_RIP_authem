import React from "react";
import { useTable, HeaderGroup, Row, Cell } from "react-table";
import { Table } from "reactstrap";
import "./CustomTable.css";

interface Transportation {
  id: number;
  date: string | null;
  date_complete: string | null;
  date_created: string | null;
  date_formation: string | null;
  moderator: string | null;
  owner: string | null;
  status: number | string;
  vehicle: string | null;
  qr: string | null;
}

interface CustomTableProps {
  data: Transportation[];
  onClick: (id: number) => void;
}

type StatusKey = 1 | 2 | 3 | 4 | 5;

type ProcessedTransportation = Omit<Transportation, "status"> & {
  status: string;
  date_created: string;
  date_formation: string;
  date_complete: string;
  qr: string;
};

const CustomTable = ({ data, onClick }: CustomTableProps) => {
  const statuses = {
    1: "Введён",
    2: "В работе",
    3: "Завершен",
    4: "Отклонен",
    5: "Удален",
  };

  const processedData: ProcessedTransportation[] = React.useMemo(() => {
    return data.map((element) => {
      const statusKey = element.status as StatusKey;

      const formatDate = (dateString: string | null): string => {
        if (!dateString) return "-";
        try {
          return new Intl.DateTimeFormat("ru-RU").format(new Date(dateString));
        } catch {
          return "-";
        }
      };

      const show_qr = (qr: string | null) => {
        return (
          <div className="transportation-icon">
            {!qr ? (
              <div>-</div>
            ) : (
              <div className="qr-hover-wrapper">
                <img
                  className="status-icon"
                  src={`data:image/png;base64,${qr}`}
                  alt="QR Icon"
                />
                <div className="qr-hover">
                  <img
                    className="qr-code"
                    width={100}
                    src={`data:image/png;base64,${qr}`}
                    alt="QR Code"
                  />
                </div>
              </div>
            )}
          </div>
        );
      };

      return {
        ...element,
        status: statuses[statusKey] || String(element.status),
        date_created: formatDate(element.date_created),
        date_formation: formatDate(element.date_formation),
        date_complete: formatDate(element.date_complete),
        qr: show_qr(element.qr, element.status),
      };
    });
  }, [data]);

  // Определяем колонки с явным указанием типа
  const columns = React.useMemo(
    () => [
      {
        Header: "Id",
        accessor: "id" as keyof ProcessedTransportation,
      },
      {
        Header: "Статус",
        accessor: "status" as keyof ProcessedTransportation,
      },
      {
        Header: "Дата создания",
        accessor: "date_created" as keyof ProcessedTransportation,
      },
      {
        Header: "День формирования",
        accessor: "date_formation" as keyof ProcessedTransportation,
      },
      {
        Header: "Дата завершения",
        accessor: "date_complete" as keyof ProcessedTransportation,
      },
      {
        Header: "QR код",
        accessor: "qr" as keyof ProcessedTransportation,
      },
    ],
    []
  );

  // Используем useTable с явным указанием типа данных
  const { headerGroups, rows, prepareRow } = useTable<ProcessedTransportation>({
    columns,
    data: processedData,
  });

  const onClickUsed = (
    row: Row<ProcessedTransportation>,
    e: React.MouseEvent<HTMLTableRowElement>
  ): void => {
    if (e.target instanceof HTMLButtonElement) {
      return;
    }
    onClick(row.values.id.toString());
  };

  return (
    <Table hover>
      <thead>
        {headerGroups.map(
          (headerGroup: HeaderGroup<ProcessedTransportation>) => (
            <tr
              {...headerGroup.getHeaderGroupProps()}
              key={headerGroup.getHeaderGroupProps().key}
            >
              {headerGroup.headers.map(
                (column: HeaderGroup<ProcessedTransportation>) => (
                  <th
                    {...column.getHeaderProps()}
                    key={column.getHeaderProps().key}
                  >
                    {column.render("Header")}
                  </th>
                )
              )}
            </tr>
          )
        )}
      </thead>
      <tbody>
        {rows.map((row: Row<ProcessedTransportation>, i: number) => {
          prepareRow(row);
          return (
            <tr
              {...row.getRowProps()}
              key={row.getRowProps().key}
              onClick={(e: React.MouseEvent<HTMLTableRowElement>) =>
                onClickUsed(row, e)
              }
              style={{ cursor: "pointer" }}
            >
              {row.cells.map((cell: Cell<ProcessedTransportation>) => (
                <td {...cell.getCellProps()} key={cell.getCellProps().key}>
                  {cell.column.id === "id" ? i + 1 : cell.render("Cell")}
                </td>
              ))}
            </tr>
          );
        })}
      </tbody>
    </Table>
  );
};

export default CustomTable;
