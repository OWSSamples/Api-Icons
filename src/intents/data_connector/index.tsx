import "@canva/app-ui-kit/styles.css";
import type {
  DataConnectorIntent,
  GetDataTableRequest,
  GetDataTableResponse,
  RenderSelectionUiRequest,
} from "@canva/intents/data";
import { prepareDataConnector } from "@canva/intents/data";
import { AppUiProvider, Rows, Text, Title } from "@canva/app-ui-kit";
import { createRoot } from "react-dom/client";
import * as styles from "styles/components.css";

// Fetches data from external sources and returns Canva's DataTable format
async function getDataTable(
  request: GetDataTableRequest,
): Promise<GetDataTableResponse> {
  const { signal } = request;

  if (signal.aborted) {
    return {
      status: "app_error",
      message: "The data fetch operation was cancelled.",
    };
  }

  return {
    status: "completed",
    dataTable: {
      rows: [{ cells: [{ type: "string", value: "Fetched data" }] }],
    },
  };
}

// Renders the selection UI for configuring the data source
async function renderSelectionUi(
  _request: RenderSelectionUiRequest,
): Promise<void> {
  const root = createRoot(document.getElementById("root") as Element);

  root.render(
    <AppUiProvider>
      <div className={styles.scrollContainer}>
        <Rows spacing="2u">
          <Title size="small">Data Connector</Title>
          <Text>
            Configure the data source for your design. Select the data you want
            to import into your Canva design.
          </Text>
        </Rows>
      </div>
    </AppUiProvider>,
  );
}

const dataConnector: DataConnectorIntent = {
  getDataTable,
  renderSelectionUi,
};

export default dataConnector;

if (module.hot) {
  module.hot.accept();
}
