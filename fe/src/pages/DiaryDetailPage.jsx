import { useParams } from 'react-router-dom';

export default function DiaryDetailPage() {
  const { id } = useParams();
  return <h2>Chi tiết nhật ký: {id}</h2>;
}
