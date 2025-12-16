import React from "react";
import { useTable, HeaderGroup, Row, Cell } from "react-table";
import { Table, Button } from "reactstrap";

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
}

interface CustomTableProps {
  data: Transportation[];
  onClick: (id: number) => void;
  onComplete: (id: number) => void;
  onReject: (id: number) => void;
}

type StatusKey = 1 | 2 | 3 | 4 | 5;

type ProcessedTransportation = Omit<Transportation, "status"> & {
  status: string;
  date_created: string;
  date_formation: string;
  date_complete: string;
  owner: string;
};

const ModeratorTable = ({
  data,
  onClick,
  onComplete,
  onReject,
}: CustomTableProps) => {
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

      return {
        ...element,
        status: statuses[statusKey] || String(element.status),
        date_created: formatDate(element.date_created),
        date_formation: formatDate(element.date_formation),
        date_complete: formatDate(element.date_complete),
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
        Header: "Создатель",
        accessor: "owner" as keyof ProcessedTransportation,
      },
      {
        Header: "Действия",
        id: "actions", // Уникальный id вместо accessor
        Cell: ({ row }: { row: Row<ProcessedTransportation> }) => (
          <div onClick={(e) => e.stopPropagation()}>
            {" "}
            {/* 5. Блокируем всплытие клика */}
            <Button
              color="success"
              size="sm"
              className="me-2"
              onClick={() => onComplete(row.original.id)} // 6. Передаем id заявки
              disabled={row.original.status !== "В работе"} // 7. Отключаем если уже завершена
            >
              Завершить
            </Button>
            <Button
              color="danger"
              size="sm"
              onClick={() => onReject(row.original.id)}
              disabled={row.original.status !== "В работе"} // 8. Отключаем если уже удалена
            >
              Отклонить
            </Button>
          </div>
        ),
      },
    ],
    [onComplete, onReject]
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
    onClick(row.original.id);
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

export default ModeratorTable;
