import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getAllUsers } from "../api";
import { setAllUserDetails } from "../context/actions/allUsersAction";
import DataTable from "./DataTable";
import { Avatar } from "@mui/material";
// import { render } from "react-dom";

const DBUsers = () => {
  const allUsers = useSelector((state) => state.allUsers);
  const dispatch = useDispatch();

  useEffect(() => {
    if (!allUsers && !Array.isArray(allUsers)) {
      getAllUsers().then((data) => {
        // console.log("aaaa", data);
        dispatch(setAllUserDetails(data));
      });
    }
  }, []);
  return (
    <div className="text-white flex items-center justify-center gap-4 pt-6 w-full">
      {Array.isArray(allUsers) && (
        <DataTable
          columns={[
            {
              title: "Image",
              field: "photoURL",
              render: (rowData) => (
                <img
                  src={rowData.photoURL ? rowData.photoURL : Avatar}
                  className="w-32 h-16 object-contain rounded-md"
                />
              ),
            },
            {
              title: "Name",
              field: "displayName",
            },
            {
              title: "Email",
              field: "email",
            },
            {
              title: "verified",
              field: "emailVerified",
              render: (rowData) => (
                <p
                  className={`px-2 py-1 w-32 text-center text-primary rounded-md ${
                    rowData.emailVerified ? "bg-emerald-500" : "bg-red-500"
                  }`}
                >
                  {" "}
                  {rowData.emailVerified ? "verified" : "Not Verified"}
                </p>
              )
            },
          ]}
          data={allUsers}
          title="List of Users"
          // actions={[
          //   {
          //     icon: "edit",
          //     tooltip: "Edit Data",
          //     onClick: (event, rowData) => {
          //       alert("You want to edit " + rowData.productId);
          //     },
          //   },
          //   {
          //     icon: "delete",
          //     tooltip: "Delete Data",
          //     onClick: (event, rowData) => {
          //       if (
          //         window.confirm("Are you sure, You want to perfrom this action")
          //       ) {
          //         deleteAProduct(rowData.productId).then((res) => {
          //           dispatch(alertSuccess("Product Deleted"));
          //           setInterval(() => {
          //             dispatch(alertNULL());
          //           }, 3000);
          //           getAllProducts().then((data) => {
          //             dispatch(setAllProducts(data));
          //           });
          //         });
          //       }
          //     },
          //   },
          // ]}
        />
      )}
      {/* <DataTable
        columns={[
          {
            title: "Image",
            field: "photoURL",
            render: (rowData) => (
              <img
                src={rowData.photoURL ? rowData.photoURL : Avatar}
                className="w-32 h-16 object-contain rounded-md"
              />
            ),
          },
          {
            title: "Name",
            field: "displayName",
          },
          {
            title: "Email",
            field: "email",
          },
          {
            title: "verified",
            field: "emailVerified",
            render: (rowData) => {
              <p
                className={`px-2 py-1 w-32 text-center text-primary rounded-md ${
                  rowData.emailVerified ? "bg-emerald-500" : "bg-red-500"
                }`}
              >
                {" "}
                {rowData.emailVerified ? "verified" : "Not Verified"}
              </p>;
            },
          },
        ]}
        data={allUsers}
        title="List of Users"
        // actions={[
        //   {
        //     icon: "edit",
        //     tooltip: "Edit Data",
        //     onClick: (event, rowData) => {
        //       alert("You want to edit " + rowData.productId);
        //     },
        //   },
        //   {
        //     icon: "delete",
        //     tooltip: "Delete Data",
        //     onClick: (event, rowData) => {
        //       if (
        //         window.confirm("Are you sure, You want to perfrom this action")
        //       ) {
        //         deleteAProduct(rowData.productId).then((res) => {
        //           dispatch(alertSuccess("Product Deleted"));
        //           setInterval(() => {
        //             dispatch(alertNULL());
        //           }, 3000);
        //           getAllProducts().then((data) => {
        //             dispatch(setAllProducts(data));
        //           });
        //         });
        //       }
        //     },
        //   },
        // ]}
      /> */}
    </div>
  );
};

export default DBUsers;
