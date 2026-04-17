import { dataverseRequest } from "../src/services/dataverse/dataverseClient.js";

const [mode, logicalName] = process.argv.slice(2);

if (!mode || !logicalName) {
  console.error("Usage: node --env-file=../.env scripts/probeDataverse.mjs <entity|attributes|sample> <logicalName>");
  process.exit(1);
}

async function main() {
  if (mode === "entity") {
    const result = await dataverseRequest(`EntityDefinitions(LogicalName='${logicalName}')`, {
      query: {
        $select: "LogicalName,EntitySetName,LogicalCollectionName,PrimaryNameAttribute,PrimaryIdAttribute"
      }
    });
    console.log(JSON.stringify(result, null, 2));
    return;
  }

  if (mode === "attributes") {
    const result = await dataverseRequest(
      `EntityDefinitions(LogicalName='${logicalName}')/Attributes/Microsoft.Dynamics.CRM.AttributeMetadata`,
      {
        query: {
          $select: "LogicalName,AttributeType",
          $top: "200"
        }
      }
    );
    const mapped = (result.value || []).map((item) => ({
      logicalName: item.LogicalName,
      attributeType: item.AttributeType
    }));
    console.log(JSON.stringify(mapped, null, 2));
    return;
  }

  if (mode === "sample") {
    const entity = await dataverseRequest(`EntityDefinitions(LogicalName='${logicalName}')`, {
      query: {
        $select: "EntitySetName"
      }
    });
    const result = await dataverseRequest(entity.EntitySetName, {
      query: {
        $top: "3"
      }
    });
    console.log(JSON.stringify(result, null, 2));
    return;
  }

  console.error(`Unsupported mode: ${mode}`);
  process.exit(1);
}

main().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
