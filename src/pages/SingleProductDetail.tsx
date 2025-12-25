import { useGetSingleProductsQuery } from "../service/apiData";
import { useParams } from "react-router";

type Props = {};

const SingleProductDetail = (props: Props) => {
  const { id } = useParams();
  const { data, isError, isLoading } = useGetSingleProductsQuery(id);
  if (isError) {
    return <h1>Ohh no we got an error</h1>;
  }

  if (isLoading) {
    return <h1>Loading...</h1>;
  }
  return (
    <>
      <div>
        {data?.images?.map((imageVal: any, index: number) => (
          <img src={imageVal} alt="" style={{ width: "200px" }} key={index} />
        ))}
        <h1>{data?.title}</h1>
        <p>$ {data?.price}</p>
        <p>{data?.description}</p>
      </div>
    </>
  );
};

export default SingleProductDetail;
