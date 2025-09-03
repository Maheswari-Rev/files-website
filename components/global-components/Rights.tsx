const Rights = () => {
  const monthYear = new Date().toLocaleString("en-US", {
    month: "long",
    year: "numeric",
  });

  return (
    <div style={{ textAlign: "center", padding: "1rem" }}>
      <p>All rights reserved — {monthYear} © Revolynk Techs Pvt. Ltd</p>
    </div>
  );
};

export default Rights;
