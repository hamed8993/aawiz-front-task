import { Card } from "./components/ui/card/card";
import { Form } from "./components/ui/form/contact-form";

export default function Home() {
  return (
    <div className="container mx-auto p-6 max-w-2xl">
      <Card className="p-6">
        <Form />
      </Card>
    </div>
  );
}
