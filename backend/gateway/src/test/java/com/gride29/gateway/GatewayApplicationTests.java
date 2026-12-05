package com.gride29.gateway;

import org.junit.jupiter.api.Test;
import org.springframework.boot.test.context.SpringBootTest;

@SpringBootTest(properties = "jwt.secret=746573742D6F6E6C792D6B65792D6E6F742D666F722D70726F64756374696F6E2D757365")
class GatewayApplicationTests {

	@Test
	void contextLoads() {
	}

}
