import React from "react";
import {
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
  Paper, TextField, Button, Radio, RadioGroup, FormControlLabel, Typography,
  Box
} from "@mui/material";
import Barcode from "react-barcode";

export default function ItemTable({ user, parts, setParts, onLogout }) {
  const updatePart = (index, field, value) => {
    const updatedParts = [...parts];
    updatedParts[index][field] = value;
    setParts(updatedParts);
  };

  const generateBarcodeValue = (row, accepted) =>
    `${row.partno}-${row.gr_no}-${accepted ? "ACCEPTED" : "REJECTED"}`;

  return (
    <Box
      sx={{
        maxWidth: "90%",
        mx: "auto",
        mt: 4,
        p: 3,
        borderRadius: 3,
        backgroundColor: "#f9fafb",
        boxShadow: 3,
      }}
    >
      {/* Header */}
      <Box
        display="flex"
        justifyContent="space-between"
        alignItems="center"
        mb={3}
      >
        <Box>
          <Typography variant="h5" fontWeight="bold">
            Item Verification
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {user.name} — {user.staffNo} — {user.date}
          </Typography>
        </Box>
        <Button variant="contained" color="error" onClick={onLogout}>
          Logout
        </Button>
      </Box>

      {/* Table */}
      <TableContainer component={Paper} elevation={3}>
        <Table>
          <TableHead sx={{ backgroundColor: "#e0f2f1" }}>
            <TableRow>
              <TableCell>Part No</TableCell>
              <TableCell>Description</TableCell>
              <TableCell>Qty</TableCell>
              <TableCell>GR No</TableCell>
              <TableCell>Comment</TableCell>
              <TableCell>Status</TableCell>
              <TableCell>Barcode</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {parts.map((row, idx) => (
              <TableRow key={idx}>
                <TableCell>
                  <TextField
                    size="small"
                    value={row.partno}
                    onChange={(e) => updatePart(idx, "partno", e.target.value)}
                  />
                </TableCell>
                <TableCell>
                  <TextField
                    size="small"
                    fullWidth
                    value={row.desc}
                    onChange={(e) => updatePart(idx, "desc", e.target.value)}
                  />
                </TableCell>
                <TableCell>
                  <TextField
                    size="small"
                    type="number"
                    value={row.qty}
                    onChange={(e) => updatePart(idx, "qty", e.target.value)}
                    sx={{ width: "70px" }}
                  />
                </TableCell>
                <TableCell>
                  <TextField
                    size="small"
                    value={row.gr_no}
                    onChange={(e) => updatePart(idx, "gr_no", e.target.value)}
                  />
                </TableCell>
                <TableCell>
                  <TextField
                    size="small"
                    multiline
                    placeholder="Accepted / Rejected comments"
                    value={row.comment}
                    onChange={(e) => updatePart(idx, "comment", e.target.value)}
                    sx={{ width: 180 }}
                  />
                </TableCell>
                <TableCell>
                  <RadioGroup
                    row
                    value={
                      row.accepted === true
                        ? "accept"
                        : row.accepted === false
                        ? "reject"
                        : ""
                    }
                    onChange={(e) =>
                      updatePart(
                        idx,
                        "accepted",
                        e.target.value === "accept" ? true : false
                      )
                    }
                  >
                    <FormControlLabel
                      value="accept"
                      control={<Radio color="success" />}
                      label="Accept"
                    />
                    <FormControlLabel
                      value="reject"
                      control={<Radio color="error" />}
                      label="Reject"
                    />
                  </RadioGroup>
                </TableCell>
                <TableCell>
                  {row.accepted !== null && (
                    <Barcode
                      value={generateBarcodeValue(row, row.accepted)}
                      format="CODE128"
                      width={1.4}
                      height={50}
                    />
                  )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Add Item Button */}
      <Box textAlign="right" mt={3}>
        <Button
          variant="contained"
          color="success"
          onClick={() =>
            setParts([
              ...parts,
              {
                partno: "",
                desc: "",
                qty: 1,
                gr_no: "",
                accepted: null,
                comment: "",
              },
            ])
          }
        >
          + Add Item
        </Button>
      </Box>
    </Box>
  );
}
