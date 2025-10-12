import React, { useEffect, useState } from "react";
import Card from "./CardUI";
import axios from "axios";
import swal from "sweetalert";
import { IP_ADDRS } from "../../Service/Constant";

const Cards = () => {
    const [vendorList, setVendorList] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        console.log("API URL:", `${IP_ADDRS}/vendors/allvendors`);
        axios
            .get(`${IP_ADDRS}/vendors/allvendors`)
            .then((res) => {
                console.log(res.data);
                setVendorList(res.data);
                setLoading(false);
            })
            .catch((err) => {
                console.log(err);
                swal("Something went Wrong", "", "error");
                setLoading(false);
            });
    }, []);

    return (
        <div className="row row-cols-3 row-cols-md-4 g-4">
            {loading ? (
                <p>Loading vendors...</p>
            ) : vendorList.length > 0 ? (
                vendorList.map((v, i) => (
                    <div className="col" key={v.id || `vendor-${i}`}>
                        <Card
                            imgsrc={`${IP_ADDRS}/vendors/${v.id}/profileImage`}
                            name={v.firstName}
                            resrc={"vendor"}
                            id={v.id}
                        />
                    </div>
                ))
            ) : (
                <p>hii No vendors available </p>
            )}
        </div>
    );
};

export default Cards;
