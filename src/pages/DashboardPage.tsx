import React from "react";
import {
  useAddewProductMutation,
  useGetAllProductsQuery,
} from "../service/apiData";
import { useNavigate } from "react-router";

type Props = {};

const DashboardPage = (props: Props) => {
  const { data, isError, isLoading } = useGetAllProductsQuery({
    refetchOnMountOrArgChange: true,
    skip: false,
    limit: 10,
  });
  const [addNewProduct, { isLoading: addLoading }] = useAddewProductMutation();

  const navigate = useNavigate();

  if (isError) {
    return <h1>Ohh no we got an error</h1>;
  }

  if (isLoading) {
    return <h1>Loading...</h1>;
  }
  const handleAddNewProduct = async () => {
    try {
      await addNewProduct({
        title: "Test",
      });
    } catch (error) {
      console.error(error);
    }
  };
  return (
    <>
      <button onClick={handleAddNewProduct} disabled={addLoading}>
        Add New Product
      </button>
      <br />
      <br />
      <br />
      {data?.products?.map((item: any, index: number) => (
        <React.Fragment key={index}>
          <div>
            {item.images.map((imageVal: any, index: number) => (
              <img
                src={imageVal}
                alt=""
                style={{ width: "200px" }}
                key={index}
                onClick={() => navigate(`/products/${item.id}`)}
              />
            ))}
            <h1>{item.title}</h1>
            <p>{item.description}</p>
          </div>
        </React.Fragment>
      ))}
    </>
  );
};

export default DashboardPage;
