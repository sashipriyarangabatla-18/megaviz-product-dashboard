import { useState } from "react";
import type { ChangeEvent } from "react";

import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Typography,
  Chip,
  Avatar,
  IconButton,
  Tooltip,
  TablePagination,
  Box,
  Card,
  CardContent,
  Stack,
  useMediaQuery,
  useTheme,
} from "@mui/material";

import VisibilityIcon from "@mui/icons-material/Visibility";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import ToggleOnIcon from "@mui/icons-material/ToggleOn";
import ToggleOffIcon from "@mui/icons-material/ToggleOff";

import type { Product } from "../types/product";

interface ProductTableProps {
  products: Product[];
  loading: boolean;
  onView: (product: Product) => void;
  onEdit: (product: Product) => void;
  onDelete: (product: Product) => void;
  onToggle: (id: number) => void;
}

function ProductTable({
  products,
  loading,
  onView,
  onEdit,
  onDelete,
  onToggle,
}: ProductTableProps) {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const safePage = Math.min(
    page,
    Math.max(0, Math.ceil(products.length / rowsPerPage) - 1)
  );

  const visibleProducts = products.slice(
    safePage * rowsPerPage,
    safePage * rowsPerPage + rowsPerPage
  );

  const handlePageChange = (
    _event: unknown,
    newPage: number
  ) => {
    setPage(newPage);
  };

  const handleRowsPerPageChange = (
    event: ChangeEvent<HTMLInputElement>
  ) => {
    setRowsPerPage(Number(event.target.value));
    setPage(0);
  };

  const getProductStatus = (product: Product) => {
    return product.isActive
      ? { label: "Active", color: "success" as const }
      : { label: "Inactive", color: "error" as const };
  };

  const getStockStatus = (product: Product) => {
    if (product.stock === 0) {
      return {
        label: "Out of Stock",
        color: "error" as const,
      };
    }

    if (product.stock <= 10) {
      return {
        label: "Low Stock",
        color: "warning" as const,
      };
    }

    return {
      label: "In Stock",
      color: "success" as const,
    };
  };

  const ActionButtons = ({ product }: { product: Product }) => {
    return (
      <Stack direction="row" spacing={0}>
        <Tooltip title="View">
          <IconButton
            size="small"
            color="primary"
            onClick={() => onView(product)}
          >
            <VisibilityIcon fontSize="small" />
          </IconButton>
        </Tooltip>

        <Tooltip title="Edit">
          <IconButton
            size="small"
            sx={{p:0.}}
            color="success"
            onClick={() => onEdit(product)}
          >
            <EditIcon fontSize="small" />
          </IconButton>
        </Tooltip>

        <Tooltip title="Delete">
          <IconButton
            size="small"
            color="error"
            onClick={() => onDelete(product)}
          >
            <DeleteIcon fontSize="small" />
          </IconButton>
        </Tooltip>

        <Tooltip
          title={product.isActive ? "Deactivate" : "Activate"}
        >
          <IconButton
            size="small"
            color="secondary"
            onClick={() => onToggle(product.id)}
          >
            {product.isActive ? (
              <ToggleOnIcon fontSize="small" />
            ) : (
              <ToggleOffIcon fontSize="small" />
            )}
          </IconButton>
        </Tooltip>
      </Stack>
    );
  };

  if (loading) {
    return (
      <Typography sx={{ p: 3 }}>
        Loading products...
      </Typography>
    );
  }

  return (
    <Paper
      sx={{
        borderRadius: 3,
        overflow: "hidden",
        width: "100%",
      }}
    >
      {/* Mobile Card Layout */}
      {isMobile ? (
        <Box sx={{ p: 2 }}>
          {visibleProducts.length === 0 ? (
            <Typography sx={{ textAlign: "center", py: 4 }}>
              No products found.
            </Typography>
          ) : (
            <Stack spacing={2}>
              {visibleProducts.map((product) => {
                const productStatus = getProductStatus(product);
                const stockStatus = getStockStatus(product);

                return (
                  <Card
                    key={product.id}
                    variant="outlined"
                    sx={{
                      borderRadius: 2,
                      boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
                    }}
                  >
                    <CardContent>
                      <Stack
                        direction="row"
                        spacing={2}
                        sx={{
                          alignItems: "center",
                          mb: 2,
                        }}
                      >
                        <Avatar
                          src={product.thumbnail}
                          variant="rounded"
                          sx={{ width: 65, height: 65 }}
                        />

                        <Box sx={{ minWidth: 0, flex: 1 }}>
                          <Typography
                            sx={{
                              fontWeight: 700,
                              overflowWrap: "anywhere",
                            }}
                          >
                            {product.title}
                          </Typography>

                          <Typography
                            variant="body2"
                            color="text.secondary"
                          >
                            ID: {product.id}
                          </Typography>
                        </Box>
                      </Stack>

                      {/* Separate Status Badges */}
                      <Stack
                        direction="row"
                        spacing={1}
                        sx={{
                          mb: 2,
                          flexWrap: "wrap",
                          gap: 1,
                        }}
                      >
                        <Chip
                          label={productStatus.label}
                          color={productStatus.color}
                          size="small"
                        />

                        <Chip
                          label={stockStatus.label}
                          color={stockStatus.color}
                          size="small"
                        />
                      </Stack>

                      <Stack
                        direction="row"
                        sx={{
                          justifyContent: "space-between",
                          mb: 2,
                          gap: 1,
                        }}
                      >
                        <Box>
                          <Typography
                            variant="caption"
                            color="text.secondary"
                          >
                            Category
                          </Typography>

                          <Typography
                            variant="body2"
                            sx={{ fontWeight: 600 }}
                          >
                            {product.category}
                          </Typography>
                        </Box>

                        <Box>
                          <Typography
                            variant="caption"
                            color="text.secondary"
                          >
                            Price
                          </Typography>

                          <Typography
                            variant="body2"
                            sx={{ fontWeight: 600 }}
                          >
                            ${product.price}
                          </Typography>
                        </Box>

                        <Box>
                          <Typography
                            variant="caption"
                            color="text.secondary"
                          >
                            Stock
                          </Typography>

                          <Typography
                            variant="body2"
                            sx={{ fontWeight: 600 }}
                          >
                            {product.stock}
                          </Typography>
                        </Box>
                      </Stack>

                      <Box
                        sx={{
                          borderTop: "1px solid #e2e8f0",
                          pt: 1,
                          display: "flex",
                          justifyContent: "flex-end",
                        }}
                      >
                        <ActionButtons product={product} />
                      </Box>
                    </CardContent>
                  </Card>
                );
              })}
            </Stack>
          )}
        </Box>
      ) : (
        /* Compact Desktop Table */
        <TableContainer sx={{ 
          width: "100%",
          maxWidth: "100%",
          overflowX: "hidden",
         }}
         >
          <Table
            size="small"
            sx={{
              width: "100%",
              tableLayout: "fixed",
              "& .MuiTableCell-root": {
                px: 1,
                py: 1.5,
              },
            }}
          >
            <TableHead>
              <TableRow sx={{ backgroundColor: "#f1f5f9" }}>
                <TableCell sx={{ width: "24%", fontWeight: 700 }}>
                  Product
                </TableCell>

                <TableCell sx={{ width: "14%", fontWeight: 700 }}>
                  Category
                </TableCell>

                <TableCell sx={{ width: "9%", fontWeight: 700 }}>
                  Price
                </TableCell>

                <TableCell sx={{ width: "7%", fontWeight: 700 }}>
                  Stock
                </TableCell>

                <TableCell sx={{ width: "14%", fontWeight: 700 }}>
                  Product Status
                </TableCell>

                <TableCell sx={{ width: "15%", fontWeight: 700 }}>
                  Stock Status
                </TableCell>

                <TableCell sx={{ width: "17%", fontWeight: 700 }}>
                  Actions
                </TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {visibleProducts.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={7} align="center">
                    No products found.
                  </TableCell>
                </TableRow>
              ) : (
                visibleProducts.map((product) => {
                  const productStatus = getProductStatus(product);
                  const stockStatus = getStockStatus(product);

                  return (
                    <TableRow key={product.id} hover>
                      <TableCell>
                        <Stack
                          direction="row"
                          spacing={1}
                          sx={{
                            alignItems: "center",
                            minWidth: 0,
                          }}
                        >
                          <Avatar
                            src={product.thumbnail}
                            variant="rounded"
                            sx={{
                              width: 36,
                              height: 36,
                              flexShrink: 0,
                            }}
                          />

                          <Box sx={{ minWidth: 0 }}>
                            <Typography
                              variant="body2"
                              sx={{
                                fontWeight: 600,
                                overflow: "hidden",
                                textOverflow: "ellipsis",
                                whiteSpace: "nowrap",
                              }}
                              title={product.title}
                            >
                              {product.title}
                            </Typography>

                            <Typography
                              variant="caption"
                              color="text.secondary"
                            >
                              ID: {product.id}
                            </Typography>
                          </Box>
                        </Stack>
                      </TableCell>

                      <TableCell>
                        <Typography
                          variant="body2"
                          sx={{
                            overflow: "hidden",
                            textOverflow: "ellipsis",
                            whiteSpace: "nowrap",
                          }}
                          title={product.category}
                        >
                          {product.category}
                        </Typography>
                      </TableCell>

                      <TableCell>
                        <Typography variant="body2">
                          ${product.price}
                        </Typography>
                      </TableCell>

                      <TableCell>{product.stock}</TableCell>

                      <TableCell>
                        <Chip
                          label={productStatus.label}
                          color={productStatus.color}
                          size="small"
                        />
                      </TableCell>

                      <TableCell>
                        <Chip
                          label={stockStatus.label}
                          color={stockStatus.color}
                          size="small"
                          sx={{ fontSize: "0.7rem" }}
                        />
                      </TableCell>

                      <TableCell>
                        <ActionButtons product={product} />
                      </TableCell>
                    </TableRow>
                  );
                })
              )}
            </TableBody>
          </Table>
        </TableContainer>
      )}

      {/* Pagination */}
      <TablePagination
        component="div"
        count={products.length}
        page={safePage}
        onPageChange={handlePageChange}
        rowsPerPage={rowsPerPage}
        onRowsPerPageChange={handleRowsPerPageChange}
        rowsPerPageOptions={[5, 10, 15]}
        sx={{
          "& .MuiTablePagination-toolbar": {
            flexWrap: "wrap",
            justifyContent: "center",
            px: 1,
          },
          "& .MuiTablePagination-selectLabel, & .MuiTablePagination-displayedRows":
            {
              fontSize: {
                xs: "0.75rem",
                sm: "0.875rem",
              },
            },
        }}
      />
    </Paper>
  );
}

export default ProductTable;