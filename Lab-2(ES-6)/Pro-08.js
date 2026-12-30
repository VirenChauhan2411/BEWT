const std = {
	name: "Viren",// name = props & Viren = std[props]
	age: 20,
	course: "BEWT"
};

for (const props in std) {
	console.log(props + ": " + std[props]);
}
